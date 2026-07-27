import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flag,
  Send,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ErrorState,
  LoadingState,
} from "../../components/common/FeedbackStates";

import { useApi } from "../../hooks/useApi";

import {
  answersService,
  cheatLogsService,
  examQuestionsService,
  examsService,
  questionsService,
  resultsService,
  sessionsService,
} from "../../services/resourceServices";

function getErrorMessage(error) {
  return (
    error?.userMessage ||
    error?.response?.data?.error ||
    error?.response?.data?.message ||
    error?.message ||
    "Unexpected server error."
  );
}

/*
 * Every exam session receives its own stable question order. The session ID
 * acts as the seed, so another student normally receives a different order,
 * while refreshing this student's page never reshuffles an active exam.
 */
function seededShuffle(items, seedValue) {
  const shuffled = [...items];
  let seed = 2166136261;

  for (const character of String(seedValue)) {
    seed ^= character.charCodeAt(0);
    seed = Math.imul(seed, 16777619);
  }

  const random = () => {
    seed += 0x6d2b79f5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[target]] = [
      shuffled[target],
      shuffled[index],
    ];
  }

  return shuffled;
}

function useIntegrityMonitor(sessionId, active) {
  useEffect(() => {
    if (!sessionId || !active) {
      return undefined;
    }

    const log = (eventType, details) => {
      return cheatLogsService
        .create({
          sessionId: Number(sessionId),
          eventType,
          details,
        })
        .catch(() => {});
    };

    const visibility = () => {
      if (document.hidden) {
        log(
          "TAB_SWITCH",
          "Student switched away from the examination tab."
        );
      }
    };

    const blur = () => {
      log(
        "WINDOW_BLUR",
        "The examination window lost focus."
      );
    };

    const copy = () => {
      log(
        "COPY",
        "Copy action detected during examination."
      );
    };

    const paste = () => {
      log(
        "PASTE",
        "Paste action detected during examination."
      );
    };

    const contextMenu = (event) => {
      event.preventDefault();

      log(
        "RIGHT_CLICK",
        "Right-click menu was blocked during examination."
      );
    };

    document.addEventListener(
      "visibilitychange",
      visibility
    );

    window.addEventListener("blur", blur);
    document.addEventListener("copy", copy);
    document.addEventListener("paste", paste);
    document.addEventListener(
      "contextmenu",
      contextMenu
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        visibility
      );

      window.removeEventListener("blur", blur);
      document.removeEventListener("copy", copy);
      document.removeEventListener("paste", paste);
      document.removeEventListener(
        "contextmenu",
        contextMenu
      );
    };
  }, [sessionId, active]);
}

export default function TakeExamPage() {
  const { examId, sessionId } = useParams();
  const navigate = useNavigate();

  const state = useApi(async () => {
    const [exam, session, mappings] =
      await Promise.all([
        examsService.get(examId),
        sessionsService.get(sessionId),
        examQuestionsService.byExam(examId),
      ]);

    const questions = await Promise.all(
      [...mappings]
        .sort(
          (first, second) =>
            first.sequence - second.sequence
        )
        .map(async (mapping) => ({
          ...(await questionsService.get(
            mapping.questionId
          )),
          examMarks: mapping.marks,
          sequence: mapping.sequence,
        }))
    );

    return {
      exam,
      session,
      questions: seededShuffle(
        questions,
        `exam-${examId}-session-${sessionId}`
      ),
    };
  }, [examId, sessionId]);

  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [flagged, setFlagged] = useState([]);
  const [remaining, setRemaining] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submissionLock = useRef(false);

  const sessionIsInProgress =
    state.data?.session?.status === "IN_PROGRESS";

  useIntegrityMonitor(
    sessionId,
    sessionIsInProgress &&
      !submitting &&
      !submitted
  );

  useEffect(() => {
    if (!state.data) {
      return undefined;
    }

    if (
      state.data.session.status !== "IN_PROGRESS"
    ) {
      navigate("/app/student/results", {
        replace: true,
        state: {
          message:
            "This examination was already submitted.",
        },
      });

      return undefined;
    }

    const started = new Date(
      state.data.session.startTime || Date.now()
    ).getTime();

    const ends =
      started +
      Number(state.data.exam.durationMinutes) *
        60000;

    const tick = () => {
      setRemaining(
        Math.max(
          0,
          Math.floor(
            (ends - Date.now()) / 1000
          )
        )
      );
    };

    tick();

    const timer = window.setInterval(
      tick,
      1000
    );

    return () => {
      window.clearInterval(timer);
    };
  }, [state.data, navigate]);

  const questions =
    state.data?.questions || [];

  const answeredCount = useMemo(() => {
    return Object.values(answers).filter(
      (value) =>
        value !== "" &&
        value !== null &&
        value !== undefined
    ).length;
  }, [answers]);

  const submit = async (automatic = false) => {
    if (
      submissionLock.current ||
      submitting ||
      submitted
    ) {
      return;
    }

    if (
      !automatic &&
      !window.confirm(
        "Submit your examination? You cannot change answers after submission."
      )
    ) {
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    setError("");

    let sessionWasSubmitted = false;

    try {
      const answerRequests = questions
        .map((question) => {
          const value =
            answers[question.questionId];

          if (
            value === undefined ||
            value === "" ||
            value === null
          ) {
            return null;
          }

          const isShortAnswer =
            question.questionType ===
            "SHORT_ANSWER";

          return answersService.create({
            sessionId: Number(sessionId),
            questionId: question.questionId,
            selectedOptionId: isShortAnswer
              ? null
              : Number(value),
            answerText: isShortAnswer
              ? String(value).trim()
              : null,
          });
        })
        .filter(Boolean);

      await Promise.all(answerRequests);

      await sessionsService.submit(sessionId);

      sessionWasSubmitted = true;
      setSubmitted(true);

      let resultMessage =
        "Examination submitted successfully.";

      try {
        await resultsService.create({
          sessionId: Number(sessionId),
        });

        resultMessage =
          "Examination submitted and your result is available.";
      } catch (resultError) {
        const message =
          getErrorMessage(resultError);

        if (
          message
            .toLowerCase()
            .includes("manual review")
        ) {
          resultMessage =
            "Examination submitted successfully. Your result will appear after the teacher reviews the short answers.";
        } else {
          resultMessage =
            "Examination submitted successfully. Result processing is still pending.";
        }
      }

      navigate("/app/student/results", {
        replace: true,
        state: {
          message: resultMessage,
        },
      });
    } catch (requestError) {
      if (sessionWasSubmitted) {
        navigate("/app/student/results", {
          replace: true,
          state: {
            message:
              "Examination submitted successfully. Result processing is pending.",
          },
        });

        return;
      }

      setError(
        getErrorMessage(requestError)
      );

      setSubmitting(false);
      submissionLock.current = false;
    }
  };

  useEffect(() => {
    if (
      remaining === 0 &&
      state.data &&
      !submitting &&
      !submitted
    ) {
      submit(true);
    }

    // submit must read the latest local answers when time reaches zero.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, state.data, submitting, submitted]);

  if (state.loading) {
    return (
      <LoadingState label="Preparing secure exam session" />
    );
  }

  if (state.error) {
    return (
      <ErrorState
        message={state.error}
        onRetry={state.refetch}
      />
    );
  }

  const question = questions[current];
  const minutes = Math.floor(
    (remaining || 0) / 60
  );
  const seconds = (remaining || 0) % 60;

  if (!question) {
    return (
      <ErrorState message="This examination does not have assigned questions yet." />
    );
  }

  const changeAnswer = (questionId, value) => {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: value,
    }));
  };

  const toggleFlag = (questionId) => {
    setFlagged((items) =>
      items.includes(questionId)
        ? items.filter(
            (id) => id !== questionId
          )
        : [...items, questionId]
    );
  };

  return (
    <div className="mx-auto max-w-7xl">
      <header className="surface mb-5 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Secure exam session #{sessionId}
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white">
            {state.data.exam.title}
          </h1>
        </div>

        <div
          className={`flex items-center gap-3 px-5 py-3 text-white ${
            remaining < 300
              ? "bg-wine"
              : "bg-[#25292a]"
          }`}
        >
          <Clock3 size={19} />

          <div>
            <p className="text-[9px] uppercase tracking-wider text-white/55">
              Time remaining
            </p>

            <p className="font-mono text-xl font-bold">
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </p>
          </div>
        </div>
      </header>

      {error && (
        <div className="mb-5 flex gap-3 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertTriangle size={18} />
          {error}
        </div>
      )}

      <div className="space-y-5">
        <main className="surface flex min-h-[620px] flex-col p-6 sm:p-9">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Question {current + 1} of{" "}
              {questions.length}
            </p>

            <button
              type="button"
              onClick={() =>
                toggleFlag(question.questionId)
              }
              className={`flex items-center gap-2 text-xs font-semibold ${
                flagged.includes(
                  question.questionId
                )
                  ? "text-wine"
                  : "text-slate-400"
              }`}
            >
              <Flag
                size={16}
                fill={
                  flagged.includes(
                    question.questionId
                  )
                    ? "currentColor"
                    : "none"
                }
              />
              Flag
            </button>
          </div>

          <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="motion-progress h-full bg-primary-gradient"
              style={{
                width: `${
                  ((current + 1) /
                    questions.length) *
                  100
                }%`,
              }}
            />
          </div>

          <h2 className="mt-10 max-w-4xl text-xl font-bold leading-8 text-white sm:text-2xl">
            {question.questionText}
          </h2>

          <p className="mt-3 text-xs text-slate-400">
            {question.examMarks} marks ·{" "}
            {question.questionType.replaceAll(
              "_",
              " "
            )}
          </p>

          {question.questionType ===
          "SHORT_ANSWER" ? (
            <textarea
              className="input mt-8 min-h-44"
              placeholder="Write your answer here…"
              value={
                answers[question.questionId] || ""
              }
              onChange={(event) =>
                changeAnswer(
                  question.questionId,
                  event.target.value
                )
              }
              disabled={submitting}
            />
          ) : (
            <div className="mt-auto grid grid-cols-[repeat(auto-fit,minmax(155px,1fr))] gap-3 pt-10">
              {(question.options || []).map(
                (option, index) => (
                  <label
                    key={option.optionId}
                    className={`answer-choice-motion flex min-h-20 cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                      Number(
                        answers[
                          question.questionId
                        ]
                      ) === option.optionId
                        ? "is-selected border-primary bg-primary/[0.08]"
                        : "border-white/10 bg-white/[0.025]"
                    }`}
                  >
                    <input
                      className="sr-only"
                      type="radio"
                      name={`question-${question.questionId}`}
                      value={option.optionId}
                      checked={
                        Number(
                          answers[
                            question.questionId
                          ]
                        ) === option.optionId
                      }
                      onChange={(event) =>
                        changeAnswer(
                          question.questionId,
                          event.target.value
                        )
                      }
                      disabled={submitting}
                    />

                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-bold ${Number(answers[question.questionId]) === option.optionId ? "bg-primary-gradient text-ink" : "bg-white/10 text-slate-300"}`}>
                      {String.fromCharCode(
                        65 + index
                      )}
                    </span>

                    <span className="text-sm font-semibold leading-5 text-slate-200">
                      {option.optionText}
                    </span>
                  </label>
                )
              )}
            </div>
          )}

          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() =>
                setCurrent(
                  Math.max(0, current - 1)
                )
              }
              disabled={
                current === 0 || submitting
              }
              className="btn-outline disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            {current < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrent(current + 1)
                }
                disabled={submitting}
                className="btn-primary"
              >
                Next
                <ChevronRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => submit(false)}
                disabled={submitting || submitted}
                className="btn-primary"
              >
                {submitting
                  ? "Submitting…"
                  : (
                    <>
                      Submit exam
                      <Send size={16} />
                    </>
                  )}
              </button>
            )}
          </div>
        </main>

        <aside className="surface question-map-bar sticky bottom-4 z-20 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-semibold">
              Question map
            </h2>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-primary" />{answeredCount} answered</span>
              <span className="flex items-center gap-2"><Flag size={14} className="text-wine" />{flagged.length} flagged</span>
              <span>{answeredCount}/{questions.length} complete</span>
            </div>
          </div>

          <div className="question-map-scroll mt-4 flex gap-2 overflow-x-auto pb-2">
            {questions.map((item, index) => (
              <button
                type="button"
                key={item.questionId}
                onClick={() => setCurrent(index)}
                disabled={submitting}
                className={`question-map-button relative grid h-11 min-w-11 place-items-center rounded-lg border text-xs font-semibold ${
                  current === index
                    ? "is-current border-primary bg-[#131617] text-white shadow-[0_0_0_1px_rgba(130,177,47,.3)]"
                    : answers[item.questionId]
                      ? "border-primary bg-primary-gradient text-ink"
                      : "border-white/10 bg-white/[0.06] text-slate-400"
                }`}
              >
                {index + 1}

                {flagged.includes(
                  item.questionId
                ) && (
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-wine" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-lg border border-amber-400/15 bg-amber-400/[0.06] px-4 py-3 text-xs leading-5 text-amber-200">
            <strong>
              Integrity monitoring is active.
            </strong>{" "}
            Tab switching, window blur, copying,
            pasting, and right-click actions are
            recorded only while the session is in
            progress.
          </div>
        </aside>
      </div>
    </div>
  );
}
