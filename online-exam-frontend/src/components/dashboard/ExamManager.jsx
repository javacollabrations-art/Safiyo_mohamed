import {
  BookOpen,
  Brain,
  CalendarDays,
  CheckCircle2,
  Edit3,
  ListPlus,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../hooks/useApi';
import { examQuestionsService, examsService, subjectsService } from '../../services/resourceServices';
import { EXAM_STATUS } from '../../utils/constants';
import { formatDate, toDateTimeInput } from '../../utils/formatters';
import { EmptyState, ErrorState, LoadingState } from '../common/FeedbackStates';
import { Modal } from '../common/Modal';
import { PageHeader } from '../common/PageHeader';
import { StatusBadge } from '../common/StatusBadge';

const blankExam = {
  title: '', description: '', durationMinutes: 60, totalMarks: 100, passingMarks: 50,
  startTime: '', endTime: '', status: 'Draft', isActive: true, examType: '', subjectId: '',
};

const examTypes = [
  { value: 'SUBJECT_BASED', title: 'Subject-Based Exam', description: 'Choose one subject. Only questions belonging to that subject can be added.', icon: BookOpen },
  { value: 'GENERAL_KNOWLEDGE', title: 'General Knowledge Exam', description: 'Aqoon Guud. Questions from every available subject can be added.', icon: Brain },
];

const normalizeExamTitle = (title = '') => title
  .trim()
  .replace(/\s+/g, ' ')
  .toLocaleLowerCase();

export function ExamManager({ teacherOnly = false }) {
  const { user } = useAuth();
  const examsState = useApi(() => examsService.list(), []);
  const subjectsState = useApi(() => subjectsService.list(), []);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [open, setOpen] = useState(false);
  const [formStep, setFormStep] = useState('type');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blankExam);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [readiness, setReadiness] = useState({ loading: false, complete: false, assignedMarks: 0, questionCount: 0 });

  const teacherExams = useMemo(() => (examsState.data || []).filter(
    (exam) => !teacherOnly || exam.createdById === user.userId,
  ), [examsState.data, teacherOnly, user.userId]);

  const exams = useMemo(() => teacherExams.filter((exam) => {
    const matchesType = typeFilter === 'ALL' || exam.examType === typeFilter;
    const searchable = `${exam.title} ${exam.description || ''} ${exam.subjectName || ''}`;
    return matchesType && searchable.toLowerCase().includes(query.toLowerCase());
  }), [teacherExams, query, typeFilter]);

  const countType = (type) => teacherExams.filter((exam) => exam.examType === type).length;

  const showForm = async (exam = null) => {
    setEditing(exam);
    setForm(exam ? {
      ...exam,
      examType: exam.examType || 'GENERAL_KNOWLEDGE',
      subjectId: exam.subjectId || '',
      startTime: toDateTimeInput(exam.startTime),
      endTime: toDateTimeInput(exam.endTime),
    } : { ...blankExam });
    setFormStep(exam ? 'details' : 'type');
    setFormError('');
    setOpen(true);

    if (!exam) {
      setReadiness({ loading: false, complete: false, assignedMarks: 0, questionCount: 0 });
      return;
    }

    setReadiness({ loading: true, complete: false, assignedMarks: 0, questionCount: 0 });
    try {
      const assigned = await examQuestionsService.byExam(exam.examId);
      const assignedMarks = assigned.reduce((sum, item) => sum + Number(item.marks || 0), 0);
      const complete = assigned.length > 0
        && Math.abs(assignedMarks - Number(exam.totalMarks || 0)) < 0.000001;
      setReadiness({ loading: false, complete, assignedMarks, questionCount: assigned.length });
    } catch (requestError) {
      setReadiness({ loading: false, complete: false, assignedMarks: 0, questionCount: 0 });
      setFormError(requestError.userMessage || 'Unable to check whether all examination questions are complete.');
    }
  };

  const chooseType = (examType) => {
    setForm({ ...blankExam, examType, title: examType === 'GENERAL_KNOWLEDGE' ? 'General Knowledge Examination' : '' });
    setFormStep('details');
  };

  const submit = async (event) => {
    event.preventDefault();
    setFormError('');

    const cleanTitle = form.title.trim().replace(/\s+/g, ' ');
    const duplicate = (examsState.data || []).some((exam) => (
      exam.examId !== editing?.examId
      && normalizeExamTitle(exam.title) === normalizeExamTitle(cleanTitle)
    ));

    if (duplicate) {
      setFormError('An examination with this name already exists. Choose another name.');
      return;
    }

    if (Number(form.passingMarks) > Number(form.totalMarks)) {
      setFormError('Passing marks cannot exceed total marks.');
      return;
    }

    if (!form.startTime || !form.endTime) {
      setFormError('Start time and end time are required.');
      return;
    }

    if (new Date(form.startTime) >= new Date(form.endTime)) {
      setFormError('Start time must be before end time.');
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      title: cleanTitle,
      // A new exam has no assigned questions and therefore cannot be
      // published until the builder reaches the configured total marks.
      status: editing ? form.status : 'Draft',
      subjectId: form.examType === 'SUBJECT_BASED' ? Number(form.subjectId) : null,
      durationMinutes: Number(form.durationMinutes),
      totalMarks: Number(form.totalMarks),
      passingMarks: Number(form.passingMarks),
      startTime: form.startTime || null,
      endTime: form.endTime || null,
      createdBy: editing?.createdById || user.userId,
    };
    try {
      if (editing) await examsService.update(editing.examId, payload);
      else await examsService.create(payload);
      setOpen(false);
      examsState.refetch();
    } catch (requestError) {
      setFormError(requestError.userMessage);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (exam) => {
    const confirmed = window.confirm(
      `Permanently delete "${exam.title}"?\n\n`
      + 'This will also delete all student attempts, answers, results, manual reviews, and cheat logs for this examination. This action cannot be undone.',
    );

    if (!confirmed) return;

    try {
      await examsService.remove(exam.examId);
      await examsState.refetch();
    } catch (requestError) {
      window.alert(requestError.userMessage || 'Could not delete examination.');
    }
  };

  if (examsState.loading || subjectsState.loading) return <LoadingState />;
  if (examsState.error || subjectsState.error) return <ErrorState message={examsState.error || subjectsState.error} onRetry={() => { examsState.refetch(); subjectsState.refetch(); }} />;
  const builderBase = teacherOnly ? '/app/teacher/exams' : '/app/admin/exams';

  return <>
    <PageHeader eyebrow={teacherOnly ? 'Assessment studio' : 'Platform examinations'} title={teacherOnly ? 'My examinations' : 'Examination management'} description="Create subject-based or general-knowledge examinations with enforced question rules." action={<button onClick={() => showForm()} className="btn-dark"><Plus size={17} />New examination</button>} />

    <div className="mb-6 grid gap-4 md:grid-cols-3">
      <button type="button" onClick={() => setTypeFilter('ALL')} className={`surface motion-lift-soft p-5 text-left ${typeFilter === 'ALL' ? 'ring-2 ring-primary' : ''}`}><p className="text-xs font-bold uppercase tracking-[.18em] text-slate-400">All exams</p><p className="mt-3 text-3xl font-semibold">{teacherExams.length}</p></button>
      {examTypes.map(({ value, title, description, icon: Icon }) => <button type="button" key={value} onClick={() => setTypeFilter(value)} className={`surface motion-lift-soft p-5 text-left ${typeFilter === value ? 'ring-2 ring-primary' : ''}`}><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold">{title}s</p><p className="mt-2 text-xs leading-5 text-slate-500">{description}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center bg-primary/[0.06] text-primary"><Icon size={19} /></span></div><p className="mt-4 text-3xl font-semibold">{countType(value)}</p></button>)}
    </div>

    <div className="mb-5 flex items-center gap-3 border border-white/10 bg-[#131617] px-4 py-3"><Search size={17} className="text-slate-400" /><input className="w-full bg-transparent text-sm outline-none" placeholder="Search examinations or subjects…" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
    <div className="table-shell">{!exams.length ? <EmptyState title="No examinations found" /> : <div className="overflow-x-auto"><table className="w-full"><thead className="table-head"><tr><th className="px-5 py-3">Examination</th><th className="px-5 py-3">Category</th><th className="px-5 py-3">Schedule</th><th className="px-5 py-3">Marks</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody className="divide-y divide-white/10">{exams.map((exam) => <tr key={exam.examId}><td className="px-5 py-4"><p className="text-sm font-semibold">{exam.title}</p><p className="mt-1 max-w-sm truncate text-xs text-slate-400">{exam.description || 'No description'}</p></td><td className="px-5 py-4"><StatusBadge value={exam.examType} /><p className="mt-2 text-xs text-slate-500">{exam.subjectName || 'All subjects'}</p></td><td className="whitespace-nowrap px-5 py-4"><p className="flex items-center gap-2 text-xs text-slate-400"><CalendarDays size={14} />{formatDate(exam.startTime)}</p><p className="mt-1 text-xs text-slate-400">{exam.durationMinutes} minutes</p></td><td className="px-5 py-4 text-sm">{exam.totalMarks} <span className="text-xs text-slate-400">/ pass {exam.passingMarks}</span></td><td className="px-5 py-4"><StatusBadge value={exam.status} /></td><td className="px-5 py-4"><div className="flex justify-end gap-2"><Link to={`${builderBase}/${exam.examId}/builder`} className="grid h-9 w-9 place-items-center border border-white/10 text-slate-500 hover:text-primary" title="Assign questions"><ListPlus size={15} /></Link><button onClick={() => showForm(exam)} className="grid h-9 w-9 place-items-center border border-white/10 text-slate-500 hover:text-primary" aria-label="Edit"><Edit3 size={15} /></button><button onClick={() => remove(exam)} className="grid h-9 w-9 place-items-center border border-white/10 text-slate-500 hover:border-rose-200 hover:text-rose-600" aria-label="Delete"><Trash2 size={15} /></button></div></td></tr>)}</tbody></table></div>}</div>

    <Modal open={open} title={editing ? 'Edit examination' : formStep === 'type' ? 'Choose examination type' : 'Create examination'} onClose={() => setOpen(false)}>
      {formStep === 'type' ? <div className="grid gap-4 sm:grid-cols-2">{examTypes.map(({ value, title, description, icon: Icon }) => <button key={value} type="button" onClick={() => chooseType(value)} className="group border border-white/10 p-6 text-left hover:border-primary hover:bg-primary/[0.05]"><span className="grid h-12 w-12 place-items-center bg-white/[0.06] text-primary group-hover:bg-[#131617]"><Icon size={22} /></span><h3 className="mt-5 text-base font-semibold">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-500">{description}</p></button>)}</div> : <>
        {formError && <p className="mb-5 bg-rose-50 p-3 text-sm text-rose-700">{formError}</p>}
        <div className="mb-5 flex items-center gap-3 bg-primary/[0.06] p-4 text-primary"><CheckCircle2 size={19} /><div><p className="text-sm font-semibold">{form.examType === 'SUBJECT_BASED' ? 'Subject-Based Exam' : 'General Knowledge Exam'}</p><p className="mt-1 text-xs text-slate-500">{form.examType === 'SUBJECT_BASED' ? 'Question choices will be restricted to the selected subject.' : 'Questions from all subjects will be available.'}</p></div></div>
        <form onSubmit={submit} className="space-y-5">
          {form.examType === 'SUBJECT_BASED' && <label className="block"><span className="label">Subject</span><select className="input" required value={form.subjectId} onChange={(event) => setForm({ ...form, subjectId: event.target.value })}><option value="">Choose available subject</option>{(subjectsState.data || []).map((subject) => <option key={subject.subjectId} value={subject.subjectId}>{subject.subjectName}</option>)}</select></label>}
          <label className="block"><span className="label">Title</span><input className="input" required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
          <p className="-mt-3 text-xs text-slate-500">Examination names must be unique. Capitalization and extra spaces are ignored.</p>
          <label className="block"><span className="label">Description</span><textarea className="input min-h-24" value={form.description || ''} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <div className="grid gap-5 sm:grid-cols-3"><label><span className="label">Duration (min)</span><input className="input" type="number" min="1" required value={form.durationMinutes} onChange={(event) => setForm({ ...form, durationMinutes: event.target.value })} /></label><label><span className="label">Total marks</span><input className="input" type="number" min="1" required value={form.totalMarks} onChange={(event) => setForm({ ...form, totalMarks: event.target.value })} /></label><label><span className="label">Passing marks</span><input className="input" type="number" min="0" required value={form.passingMarks} onChange={(event) => setForm({ ...form, passingMarks: event.target.value })} /></label></div>
          <div className="grid gap-5 sm:grid-cols-2"><label><span className="label">Starts</span><input className="input" type="datetime-local" value={form.startTime || ''} onChange={(event) => setForm({ ...form, startTime: event.target.value })} /></label><label><span className="label">Ends</span><input className="input" type="datetime-local" value={form.endTime || ''} onChange={(event) => setForm({ ...form, endTime: event.target.value })} /></label></div>
          <div className="grid gap-5 sm:grid-cols-2"><label><span className="label">Status</span><select className="input disabled:cursor-not-allowed disabled:bg-white/[0.06] disabled:text-slate-500" disabled={!editing || readiness.loading || !readiness.complete} value={editing ? form.status : 'Draft'} onChange={(event) => setForm({ ...form, status: event.target.value })}>{EXAM_STATUS.map((status) => <option key={status}>{status}</option>)}</select>{!editing ? <span className="mt-2 block text-xs text-slate-500">New examinations always start as Draft.</span> : readiness.loading ? <span className="mt-2 block text-xs text-slate-500">Checking assigned questions and marks…</span> : readiness.complete ? <span className="mt-2 block text-xs text-emerald-700">Complete: {readiness.questionCount} questions carry all {readiness.assignedMarks} marks. Status is enabled.</span> : <span className="mt-2 block text-xs text-amber-700">Status remains Draft until at least one question is added and assigned marks exactly equal {form.totalMarks}.</span>}</label><label><span className="label">Availability</span><select className="input" value={String(form.isActive)} onChange={(event) => setForm({ ...form, isActive: event.target.value === 'true' })}><option value="true">Active</option><option value="false">Inactive</option></select></label></div>
          {form.status === 'Published' && <p className="bg-amber-50 p-3 text-xs leading-5 text-amber-800">Publishing is allowed only when the assigned question marks exactly equal the examination total marks.</p>}
          <div className="flex justify-between gap-3 pt-2">{!editing ? <button type="button" className="btn-outline" onClick={() => setFormStep('type')}>Change type</button> : <span />}<div className="flex gap-3"><button type="button" className="btn-outline" onClick={() => setOpen(false)}>Cancel</button><button className="btn-dark" disabled={saving}>{saving ? 'Saving…' : 'Save examination'}</button></div></div>
        </form>
      </>}
    </Modal>
  </>;
}
