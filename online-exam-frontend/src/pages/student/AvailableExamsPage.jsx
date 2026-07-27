import {
  AlertCircle,
  CalendarDays,
  Clock3,
  LockKeyhole,
  PlayCircle,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/common/FeedbackStates";

import { PageHeader } from "../../components/common/PageHeader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { useAuth } from "../../context/AuthContext";
import { useApi } from "../../hooks/useApi";

import {
  examsService,
  sessionsService,
} from "../../services/resourceServices";

import { formatDate } from "../../utils/formatters";

function normalizeStatus(status) {
  return String(status || "")
    .trim()
    .toUpperCase();
}

function getStartExamError(error) {
  const backendMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.userMessage ||
    error?.message;

  if (
    /already (submitted|completed)/i.test(
      backendMessage || ""
    )
  ) {
    return "You have already submitted this examination. Open My results to view your result.";
  }

  if (/auto.?submitted|time limit/i.test(backendMessage || "")) {
    return "Your examination was submitted automatically because the time limit ended. Open My results to view your result.";
  }

  if (/not started/i.test(backendMessage || "")) {
    return "This examination has not started yet. Check its scheduled start time.";
  }

  if (/already ended|has ended/i.test(backendMessage || "")) {
    return "This examination has already ended and can no longer be started.";
  }

  if (/inactive|not published/i.test(backendMessage || "")) {
    return "This examination is not currently available. Please contact your teacher.";
  }

  if (!error?.response) {
    return "Cannot reach the server. Confirm that Spring Boot is running on port 8080, then try again.";
  }

  if (
    error.response.status >= 500 ||
    /unexpected server error/i.test(backendMessage || "")
  ) {
    return "The server could not start this examination. Please try again or contact your teacher.";
  }

  return (
    backendMessage ||
    "The examination could not be started. Please try again."
  );
}

function getExamAvailability(exam, currentTime) {
  const status = normalizeStatus(exam.status);

  if (exam.isActive !== true) {
    return {
      canStart: false,
      label: "Examination inactive",
      reason: "This examination has been disabled.",
      type: "inactive",
    };
  }

  if (status !== "PUBLISHED") {
    return {
      canStart: false,
      label: "Not published",
      reason: "This examination has not been published.",
      type: "draft",
    };
  }

  const startTime = exam.startTime
    ? new Date(exam.startTime)
    : null;

  const endTime = exam.endTime
    ? new Date(exam.endTime)
    : null;

  if (
    startTime &&
    !Number.isNaN(startTime.getTime()) &&
    currentTime < startTime
  ) {
    return {
      canStart: false,
      label: "Not started yet",
      reason: `Starts ${formatDate(exam.startTime)}`,
      type: "upcoming",
    };
  }

  if (
    endTime &&
    !Number.isNaN(endTime.getTime()) &&
    currentTime > endTime
  ) {
    return {
      canStart: false,
      label: "Examination ended",
      reason: `Ended ${formatDate(exam.endTime)}`,
      type: "ended",
    };
  }

  return {
    canStart: true,
    label: "Start examination",
    reason: "The examination is available now.",
    type: "available",
  };
}

export default function AvailableExamsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [currentTime, setCurrentTime] =
    useState(new Date());

  const [startingExamId, setStartingExamId] =
    useState(null);

  const [actionError, setActionError] =
    useState("");

  const state = useApi(
    () => examsService.active(),
    []
  );

  /*
   * Update the current time every 30 seconds.
   * This automatically enables an examination when its
   * scheduled start time arrives.
   */
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  /*
   * Students should only see Published and active exams.
   * Draft examinations are removed here.
   */
  const availableExams = useMemo(() => {
    return (state.data || [])
      .filter((exam) => {
        const published =
          normalizeStatus(exam.status) ===
          "PUBLISHED";

        return (
          published &&
          exam.isActive === true
        );
      })
      .sort((firstExam, secondExam) => {
        const firstTime = new Date(
          firstExam.startTime || 0
        ).getTime();

        const secondTime = new Date(
          secondExam.startTime || 0
        ).getTime();

        return firstTime - secondTime;
      });
  }, [state.data]);

  const startExam = async (exam) => {
    const availability = getExamAvailability(
      exam,
      currentTime
    );

    if (!availability.canStart) {
      setActionError(availability.reason);
      return;
    }

    if (!user?.userId) {
      setActionError(
        "Your student account information is missing. Please sign out and sign in again."
      );
      return;
    }

    setStartingExamId(exam.examId);
    setActionError("");

    try {
      const session =
        await sessionsService.create({
          studentId: user.userId,
          examId: exam.examId,
        });

      if (!session?.sessionId) {
        throw new Error(
          "The backend did not return a session ID."
        );
      }

      navigate(
        `/app/student/exams/${exam.examId}/session/${session.sessionId}`
      );
    } catch (error) {
      setActionError(getStartExamError(error));
    } finally {
      setStartingExamId(null);
    }
  };

  if (state.loading) {
    return <LoadingState />;
  }

  if (state.error) {
    return (
      <ErrorState
        message={state.error}
        onRetry={state.refetch}
      />
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Assessment schedule"
        title="Available examinations"
        description="Published examinations appear here. You can start an examination only during its scheduled time."
      />

      {actionError && (
        <div className="mb-6 flex items-start gap-3 border-l-2 border-wine bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle
            className="mt-0.5 shrink-0"
            size={18}
          />

          <div className="flex-1">
            <p className="font-semibold">
              Examination could not start
            </p>

            <p className="mt-1">
              {actionError}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActionError("")}
            className="text-xs font-semibold hover:underline"
          >
            Close
          </button>
        </div>
      )}

      {!availableExams.length ? (
        <EmptyState title="No published examinations are available" />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {availableExams.map(
            (exam, index) => {
              const availability =
                getExamAvailability(
                  exam,
                  currentTime
                );

              const isStarting =
                startingExamId === exam.examId;

              return (
                <article
                  key={exam.examId}
                  className="surface motion-lift group p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-bold text-primary">
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                      .
                    </span>

                    <StatusBadge
                      value={exam.status}
                    />
                  </div>

                  <h2 className="mt-10 text-2xl font-semibold tracking-tight">
                    {exam.title}
                  </h2>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                    {exam.description ||
                      "Read every question carefully and submit before the timer ends."}
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-3 border-y border-white/10 py-5 text-xs text-slate-500">
                    <p className="flex items-center gap-2">
                      <Clock3
                        size={15}
                        className="text-primary"
                      />

                      {exam.durationMinutes} minutes
                    </p>

                    <p>
                      {exam.totalMarks} marks · pass{" "}
                      {exam.passingMarks}
                    </p>

                    <p className="col-span-2 flex items-center gap-2">
                      <CalendarDays
                        size={15}
                        className="text-primary"
                      />

                      Starts:{" "}
                      {formatDate(
                        exam.startTime
                      )}
                    </p>

                    {exam.endTime && (
                      <p className="col-span-2 flex items-center gap-2">
                        <CalendarDays
                          size={15}
                          className="text-primary"
                        />

                        Ends:{" "}
                        {formatDate(
                          exam.endTime
                        )}
                      </p>
                    )}
                  </div>

                  {!availability.canStart && (
                    <div className="mt-5 flex items-start gap-3 bg-white/[0.035] p-4 text-xs text-slate-500">
                      <LockKeyhole
                        className="mt-0.5 shrink-0 text-slate-400"
                        size={16}
                      />

                      <div>
                        <p className="font-semibold text-slate-200">
                          {availability.label}
                        </p>

                        <p className="mt-1">
                          {availability.reason}
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      startExam(exam)
                    }
                    disabled={
                      !availability.canStart ||
                      isStarting
                    }
                    className={`mt-6 flex w-full items-center justify-center gap-2 px-5 py-4 text-sm font-semibold ${
                      availability.canStart
                        ? "bg-ink text-white hover:bg-primary-gradient"
                        : "cursor-not-allowed bg-white/[0.06] text-slate-400"
                    }`}
                  >
                    {availability.canStart ? (
                      <PlayCircle size={18} />
                    ) : (
                      <LockKeyhole size={18} />
                    )}

                    {isStarting
                      ? "Creating session…"
                      : availability.label}
                  </button>
                </article>
              );
            }
          )}
        </div>
      )}
    </>
  );
}
