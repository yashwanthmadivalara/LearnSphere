import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Plus, RotateCcw, Trophy, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

const blankQuestion = { prompt: '', kind: 'multiple_choice', options: ['', '', '', ''], answer: '' };

export default function AssessmentCenter({ courses = [], setData, notify = () => {} }) {
  const [assessments, setAssessments] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState(courses[0]?.name || '');
  const [question, setQuestion] = useState(blankQuestion);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);

  const userId = globalThis.__learnsphereUserId;
  const load = async () => {
    if (!supabase || !userId) return;
    const [a, h] = await Promise.all([
      supabase.from('assessments').select('*').order('created_at', { ascending: false }),
      supabase.from('assessment_attempts').select('*').order('completed_at', { ascending: false })
    ]);
    if (!a.error) setAssessments(a.data || []);
    if (!h.error) setAttempts(h.data || []);
  };
  useEffect(() => { load(); }, [userId]);

  const createAssessment = async () => {
    const cleanOptions = question.options.map(x => x.trim()).filter(Boolean);
    if (!title.trim() || !question.prompt.trim() || !question.answer.trim()) return notify('Add a title, question, and answer');
    if (question.kind === 'multiple_choice' && cleanOptions.length < 2) return notify('Add at least two answer options');
    const payload = { title: title.trim(), course_name: course || 'Personal learning', kind: question.kind === 'flashcard' ? 'flashcard' : 'quiz', questions: [{ ...question, options: cleanOptions, answer: question.answer.trim() }] };
    setBusy(true);
    if (supabase && userId) {
      const result = await supabase.from('assessments').insert({ ...payload, user_id: userId }).select().single();
      if (result.error) { setBusy(false); return notify(result.error.message); }
      setAssessments(prev => [result.data, ...prev]);
    } else setAssessments(prev => [{ ...payload, id: `local-${Date.now()}`, created_at: new Date().toISOString() }, ...prev]);
    setBusy(false); setShowCreate(false); setTitle(''); setQuestion(blankQuestion); notify('Assessment created');
  };

  const submit = async () => {
    if (!selected) return;
    const questions = selected.questions || [];
    const score = selected.kind === 'flashcard' ? (revealed ? 100 : 0) : questions.length ? Math.round((questions.filter((q, i) => String(answer[i] || '').trim().toLowerCase() === String(q.answer).trim().toLowerCase()).length / questions.length) * 100) : 0;
    const attempt = { assessment_id: selected.id, user_id: userId, score, answers: answer, completed_at: new Date().toISOString() };
    if (supabase && userId) {
      const result = await supabase.from('assessment_attempts').insert(attempt).select().single();
      if (result.error) return notify(result.error.message);
      setAttempts(prev => [result.data, ...prev]);
    } else setAttempts(prev => [{ ...attempt, id: `local-${Date.now()}` }, ...prev]);
    if (score < 70) {
      notify('Below 70% — revision suggested');
      const weak = selected.course_name || 'Personal learning';
      setData?.(d => ({ ...d, revisions: [...d.revisions, { id: Date.now(), title: `Review weak areas: ${weak}`, course: weak, date: 'Today', status: 'Due', reminderMinutes: 10, repeatMinutes: 10, notifyEnabled: true }] }));
    } else notify(`Great work — ${score}%`);
    setSelected(null); setAnswer('');
  };

  const average = useMemo(() => attempts.length ? Math.round(attempts.reduce((sum, x) => sum + Number(x.score || 0), 0) / attempts.length) : null, [attempts]);
  return <>
    <div className="page-head"><div><div className="eyebrow">Check your understanding</div><h1>Assessments</h1><p>Use retrieval practice to find what needs more attention.</p></div><button className="primary" onClick={() => setShowCreate(true)}><Plus size={16}/> Create assessment</button></div>
    <div className="assessment-grid"><div className="assessment-score"><div className="score-ring"><b>{average === null ? '—' : `${average}%`}</b><span>Average score</span></div><div><h3>{attempts.length ? `${attempts.length} attempt${attempts.length === 1 ? '' : 's'} recorded` : 'Build your first assessment'}</h3><p>{attempts.length ? 'Keep practising the topics where your score is lowest.' : 'Create a quiz or flashcard deck for any course.'}</p></div></div><div className="panel"><div className="panel-title"><h3>Recent attempts</h3></div>{attempts.slice(0, 5).map(a => <div className="assessment-attempt" key={a.id}><span>{a.score >= 70 ? <Check size={15}/> : <RotateCcw size={15}/>}</span><b>{a.score}%</b><small>{new Date(a.completed_at).toLocaleDateString()}</small></div>)}{!attempts.length && <div className="empty compact"><Trophy size={26}/><span>Nothing completed yet</span></div>}</div></div>
    <div className="panel assessment-list"><div className="panel-title"><h3>Your assessments</h3><span>{assessments.length} deck{assessments.length === 1 ? '' : 's'}</span></div>{assessments.map(a => <button className="assessment-row" key={a.id} onClick={() => { setRevealed(false); setAnswer({}); setSelected(a); }}><span><b>{a.title}</b><small>{a.course_name} · {a.kind === 'flashcard' ? 'Flashcards' : `${(a.questions || []).length} questions`}</small></span><ChevronRight size={17}/></button>)}{!assessments.length && <div className="empty"><Trophy size={30}/><b>No assessments yet</b><span>Create one to start measuring recall.</span></div>}</div>
    {showCreate && <div className="overlay"><div className="modal"><button className="modal-close" onClick={() => setShowCreate(false)}><X size={18}/></button><div className="eyebrow">Assessment builder</div><h2>Create assessment</h2><label>Title<input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. SQL joins checkpoint"/></label><label>Course<select value={course} onChange={e => setCourse(e.target.value)}>{courses.map(c => <option key={c.id}>{c.name}</option>)}<option>Personal learning</option></select></label><label>Question type<select value={question.kind} onChange={e => setQuestion({ ...question, kind: e.target.value })}><option value="multiple_choice">Multiple choice</option><option value="written">Written answer</option><option value="flashcard">Flashcard</option></select></label><label>Question or front<input value={question.prompt} onChange={e => setQuestion({ ...question, prompt: e.target.value })} placeholder="What should the learner recall?"/></label>{question.kind === 'multiple_choice' && <label>Options (comma separated)<input value={question.options.join(', ')} onChange={e => setQuestion({ ...question, options: e.target.value.split(',') })} placeholder="Option A, Option B, Option C"/></label>}<label>{question.kind === 'flashcard' ? 'Back of card' : 'Correct answer'}<input value={question.answer} onChange={e => setQuestion({ ...question, answer: e.target.value })} placeholder="The expected answer"/></label><div className="modal-actions"><button className="secondary" onClick={() => setShowCreate(false)}>Cancel</button><button className="primary" disabled={busy} onClick={createAssessment}>{busy ? 'Creating…' : 'Create assessment'}</button></div></div></div>}
    {selected && <div className="overlay"><div className="modal"><button className="modal-close" onClick={() => setSelected(null)}><X size={18}/></button><div className="eyebrow">{selected.kind === 'flashcard' ? 'Flashcard' : 'Quiz'}</div><h2>{selected.title}</h2>{(selected.questions || []).map((q, i) => <div className="assessment-question" key={i}><b>{q.prompt}</b>{q.kind === 'flashcard' ? <>{revealed ? <div className="flashcard-back">{q.answer}</div> : <button className="secondary" onClick={() => setRevealed(true)}>Reveal answer</button>}<input type="hidden" value={revealed ? q.answer : ''} onChange={() => {}}/> </> : q.kind === 'multiple_choice' ? q.options.map(option => <label key={option}><input type="radio" name={`q-${i}`} onChange={() => setAnswer({ ...answer, [i]: option })}/>{option}</label>) : <input value={answer[i] || ''} onChange={e => setAnswer({ ...answer, [i]: e.target.value })} placeholder="Type your answer"/>}</div>)}<div className="modal-actions"><button className="secondary" onClick={() => setSelected(null)}>Cancel</button><button className="primary" onClick={submit}>Submit attempt</button></div></div></div>}
  </>;
}
