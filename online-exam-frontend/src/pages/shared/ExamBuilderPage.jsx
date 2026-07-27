import {
  ArrowLeft,
  CheckCircle2,
  CircleGauge,
  Plus,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState } from '../../components/common/FeedbackStates';
import { PageHeader } from '../../components/common/PageHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../hooks/useApi';
import { examQuestionsService, examsService, questionsService } from '../../services/resourceServices';

const numberText = (value) => Number(value || 0).toLocaleString(undefined, {
  maximumFractionDigits: 2,
});

export default function ExamBuilderPage() {
  const { examId } = useParams();
  const { primaryRole } = useAuth();
  const state = useApi(async () => {
    const [exam, assigned, questions] = await Promise.all([
      examsService.get(examId),
      examQuestionsService.byExam(examId),
      questionsService.list(),
    ]);
    return { exam, assigned, questions };
  }, [examId]);

  const [selectedId, setSelectedId] = useState('');
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);

  if (state.loading) return <LoadingState />;
  if (state.error) return <ErrorState message={state.error} onRetry={state.refetch} />;

  const { exam, assigned, questions } = state.data;
  const totalMarks = Number(exam.totalMarks || 0);
  const assignedMarks = assigned.reduce(
    (sum, item) => sum + Number(item.marks || 0),
    0,
  );
  const remainingMarks = Math.max(0, totalMarks - assignedMarks);
  const completion = totalMarks > 0
    ? Math.min(100, (assignedMarks / totalMarks) * 100)
    : 0;
  const marksComplete = Math.abs(remainingMarks) < 0.000001;
  const canEdit = exam.status === 'Draft';

  const assignedIds = new Set(assigned.map((item) => item.questionId));
  const available = questions.filter((question) => {
    if ([...assignedIds].some((id) => String(id) === String(question.questionId))) return false;
    if (exam.examType === 'SUBJECT_BASED') {
      return String(question.subjectId) === String(exam.subjectId);
    }
    return true;
  }).sort((first, second) => {
    const typeOrder = { MCQ: 0, TRUE_FALSE: 1, SHORT_ANSWER: 2 };
    return (typeOrder[first.questionType] ?? 99) - (typeOrder[second.questionType] ?? 99);
  });

  const selectQuestion = (event) => {
    const value = event.target.value;
    setSelectedId(value);
    setError('');
    // Marks belong to the exam-question assignment, so the teacher must
    // enter them explicitly instead of inheriting Question.marks.
    setMarks('');
  };

  const add = async (event) => {
    event.preventDefault();
    setError('');

    const numericMarks = Number(marks);

    if (!selectedId) {
      setError('Choose a question first.');
      return;
    }

    if (!Number.isFinite(numericMarks) || numericMarks <= 0) {
      setError('Enter marks greater than zero.');
      return;
    }

    if (numericMarks > remainingMarks) {
      setError(`Only ${numberText(remainingMarks)} marks remain.`);
      return;
    }

    setWorking(true);
    try {
      await examQuestionsService.create({
        examId: Number(examId),
        questionId: Number(selectedId),
        marks: numericMarks,
        sequence: assigned.length + 1,
      });
      setSelectedId('');
      setMarks('');
      await state.refetch();
    } catch (requestError) {
      setError(requestError.userMessage || 'Unable to add the question.');
    } finally {
      setWorking(false);
    }
  };

  const remove = async (id) => {
    setError('');
    try {
      await examQuestionsService.remove(id);
      await state.refetch();
    } catch (requestError) {
      setError(requestError.userMessage || 'Unable to remove the question.');
    }
  };

  const base = primaryRole === 'ADMIN'
    ? '/app/admin/exams'
    : '/app/teacher/exams';
  const ruleText = exam.examType === 'SUBJECT_BASED'
    ? `${exam.subjectName} questions only`
    : 'Questions from all subjects';

  return <>
    <Link
      to={base}
      className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-primary"
    >
      <ArrowLeft size={15} />Back to examinations
    </Link>

    <PageHeader
      eyebrow="Exam builder"
      title={exam.title}
      description={`${numberText(totalMarks)} total marks · ${exam.durationMinutes} minutes · ${ruleText}`}
    />

    <div className="mb-6 grid gap-4 sm:grid-cols-3">
      <div className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">Exam total</p>
        <p className="mt-3 text-3xl font-semibold">{numberText(totalMarks)}</p>
        <p className="mt-1 text-xs text-slate-500">marks required</p>
      </div>
      <div className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">Assigned</p>
        <p className="mt-3 text-3xl font-semibold text-primary">{numberText(assignedMarks)}</p>
        <p className="mt-1 text-xs text-slate-500">marks across {assigned.length} questions</p>
      </div>
      <div className={`surface p-5 ${marksComplete ? 'ring-2 ring-emerald-500' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">Remaining</p>
            <p className={`mt-3 text-3xl font-semibold ${marksComplete ? 'text-emerald-600' : 'text-amber-600'}`}>
              {numberText(remainingMarks)}
            </p>
          </div>
          {marksComplete
            ? <CheckCircle2 className="text-emerald-500" size={28} />
            : <CircleGauge className="text-amber-500" size={28} />}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {marksComplete ? 'Ready to publish' : 'must still be assigned'}
        </p>
      </div>
    </div>

    <div className="mb-6 h-2 overflow-hidden rounded-full bg-white/[0.06]">
      <div
        className={`motion-progress h-full ${marksComplete ? 'bg-emerald-500' : 'bg-primary-gradient'}`}
        style={{ width: `${completion}%` }}
      />
    </div>

    {!canEdit && (
      <p className="mb-6 border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Change this examination back to <strong>Draft</strong> before adding, editing, or removing questions.
      </p>
    )}

    <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
      <section className="table-shell">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-sm font-semibold">Assigned questions</h2>
          <p className="mt-1 text-xs text-slate-400">Displayed in sequence order during the exam</p>
        </div>

        {!assigned.length
          ? <EmptyState title="No questions assigned" />
          : <div className="divide-y divide-white/10">
            {[...assigned]
              .sort((a, b) => a.sequence - b.sequence)
              .map((item) => (
                <article key={item.examQuestionId} className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-primary">
                        {String(item.sequence).padStart(2, '0')}.
                      </span>
                      <StatusBadge value={`${numberText(item.marks)} marks`} />
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-6">{item.questionText}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.examQuestionId)}
                    disabled={!canEdit}
                    className="text-slate-400 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Remove question"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
          </div>}
      </section>

      <aside className="surface h-fit p-6">
        <h2 className="text-lg font-semibold">Add a question</h2>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          {ruleText}. Enter the marks this question carries in this examination.
        </p>

        {error && <p className="mt-4 bg-rose-50 p-3 text-xs text-rose-700">{error}</p>}

        <form onSubmit={add} className="mt-6 space-y-5">
          <label className="block">
            <span className="label">Question</span>
            <select
              className="input"
              required
              disabled={!canEdit || marksComplete}
              value={selectedId}
              onChange={selectQuestion}
            >
              <option value="">Choose question</option>
              {available.map((question) => (
                <option key={question.questionId} value={question.questionId}>
                  [{String(question.questionType || 'QUESTION').replaceAll('_', ' ')}] [{question.subjectName || 'General'}] {question.questionText.slice(0, 70)}
                </option>
              ))}
            </select>
          </label>

          {!available.length && !marksComplete && (
            <p className="text-xs leading-5 text-amber-700">
              No eligible questions remain. Add questions to the question bank first.
            </p>
          )}

          <label className="block">
            <span className="label">Marks for this examination</span>
            <input
              className="input"
              type="number"
              min="0.5"
              max={remainingMarks}
              step="0.5"
              required
              disabled={!canEdit || marksComplete}
              value={marks}
              onChange={(event) => setMarks(event.target.value)}
            />
            <span className="mt-2 block text-xs text-slate-500">
              Maximum allowed now: {numberText(remainingMarks)} marks
            </span>
          </label>

          <button
            className="btn-dark w-full"
            disabled={!canEdit || !available.length || marksComplete || working}
          >
            <Plus size={16} />{working ? 'Adding…' : 'Add to exam'}
          </button>
        </form>
      </aside>
    </div>
  </>;
}
