import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, Check, ChevronUp, Clock3, Edit2, Plus, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { recordLearningActivity } from '../services/activity';

export default function CourseDetail({ course, onBack, notify }) {
  const [modules, setModules] = useState([]);
  const [topics, setTopics] = useState([]);
  const [moduleTitle, setModuleTitle] = useState('');
  const [topicDrafts, setTopicDrafts] = useState({});
  const [editingModule, setEditingModule] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!supabase || typeof course.id !== 'string') { setLoading(false); return; }
    const { data: moduleRows } = await supabase.from('modules').select('*').eq('course_id', course.id).order('position');
    const ids = (moduleRows || []).map(m => m.id);
    const { data: topicRows } = ids.length ? await supabase.from('topics').select('*').in('module_id', ids).order('position') : { data: [] };
    setModules(moduleRows || []); setTopics(topicRows || []); setLoading(false);
  };
  useEffect(() => { load(); }, [course.id]);

  const completed = topics.filter(t => t.status === 'Completed').length;
  const progress = topics.length ? Math.round((completed / topics.length) * 100) : 0;
  const addModule = async () => {
    if (!moduleTitle.trim()) return;
    if (!supabase || typeof course.id !== 'string') {
      setModules(prev => [...prev, { id: Date.now(), course_id: course.id, title: moduleTitle, position: prev.length }]);
    } else {
      const { data, error } = await supabase.from('modules').insert({ course_id: course.id, title: moduleTitle, position: modules.length }).select().single();
      if (error) return notify(error.message);
      setModules(prev => [...prev, data]);
    }
    setModuleTitle(''); notify('Module added');
  };
  const addTopic = async moduleId => {
    const title = (topicDrafts[moduleId] || '').trim(); if (!title) return;
    const position = topics.filter(t => t.module_id === moduleId).length;
    if (!supabase || typeof course.id !== 'string') setTopics(prev => [...prev, { id: Date.now(), module_id: moduleId, title, status: 'Not Started', position }]);
    else {
      const { data, error } = await supabase.from('topics').insert({ module_id: moduleId, title, status: 'Not Started', position }).select().single();
      if (error) return notify(error.message); setTopics(prev => [...prev, data]);
    }
    setTopicDrafts(prev => ({ ...prev, [moduleId]: '' })); notify('Topic added');
  };
  const toggleTopic = async topic => {
    const status = topic.status === 'Completed' ? 'Not Started' : 'Completed';
    setTopics(prev => prev.map(t => t.id === topic.id ? { ...t, status } : t));
    if (supabase && typeof topic.id === 'string') {
      await supabase.from('topics').update({ status }).eq('id', topic.id);
      const { data: { user } } = await supabase.auth.getUser();
      if (user) await recordLearningActivity({ userId: user.id, courseId: course.id, topicsCompleted: status === 'Completed' ? 1 : -1 });
    }
  };
  const deleteModule = async id => {
    setModules(prev => prev.filter(m => m.id !== id)); setTopics(prev => prev.filter(t => t.module_id !== id));
    if (supabase && typeof id === 'string') await supabase.from('modules').delete().eq('id', id);
  };
  const saveModule = async id => {
    const title = editingTitle.trim(); if (!title) return;
    setModules(prev => prev.map(module => module.id === id ? { ...module, title } : module));
    if (supabase && typeof id === 'string') await supabase.from('modules').update({ title }).eq('id', id);
    setEditingModule(null); setEditingTitle(''); notify('Module updated');
  };
  const moveModule = async (id, direction) => {
    const index = modules.findIndex(module => module.id === id); const target = index + direction;
    if (index < 0 || target < 0 || target >= modules.length) return;
    const next = [...modules]; [next[index], next[target]] = [next[target], next[index]];
    const reordered = next.map((module, position) => ({ ...module, position })); setModules(reordered);
    if (supabase) await Promise.all(reordered.filter(module => typeof module.id === 'string').map(module => supabase.from('modules').update({ position: module.position }).eq('id', module.id)));
  };
  const moduleStats = useMemo(() => Object.fromEntries(modules.map(m => { const ts = topics.filter(t => t.module_id === m.id); return [m.id, { done: ts.filter(t => t.status === 'Completed').length, total: ts.length }]; })), [modules, topics]);

  return <div className="course-detail"><button className="back-link" onClick={onBack}><ArrowLeft size={15}/> Back to courses</button><div className="course-detail-head"><div><div className="eyebrow">{course.category}</div><h1>{course.name}</h1><p>{course.description}</p></div><div className="curriculum-score"><b>{progress}%</b><span>curriculum complete</span></div></div><div className="curriculum-progress"><div className="bar"><i style={{ width: `${progress}%`, background: course.color }}/></div><span>{completed} completed · {topics.length - completed} pending · {topics.length} total topics</span></div><div className="module-create"><input value={moduleTitle} onChange={e => setModuleTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && addModule()} placeholder="Add a module, e.g. Day 1 — Fundamentals"/><button className="primary" onClick={addModule}><Plus size={15}/> Add module</button></div>{loading ? <div className="empty"><Clock3 size={26}/> Loading curriculum…</div> : modules.length ? modules.map((module, moduleIndex) => <section className="module-card panel" key={module.id}><div className="module-head"><div>{editingModule === module.id ? <input className="module-edit-input" autoFocus value={editingTitle} onChange={e => setEditingTitle(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveModule(module.id)}/> : <h3>{module.title}</h3>}<span>{moduleStats[module.id]?.done || 0} / {moduleStats[module.id]?.total || 0} topics complete</span></div><div className="module-actions"><button onClick={() => moveModule(module.id, -1)} disabled={moduleIndex === 0} title="Move module up"><ArrowUp size={15}/></button><button onClick={() => moveModule(module.id, 1)} disabled={moduleIndex === modules.length - 1} title="Move module down"><ArrowDown size={15}/></button>{editingModule === module.id ? <button onClick={() => saveModule(module.id)} title="Save module"><Check size={15}/></button> : <button onClick={() => { setEditingModule(module.id); setEditingTitle(module.title); }} title="Edit module"><Edit2 size={15}/></button>}<button onClick={() => deleteModule(module.id)} title="Delete module"><Trash2 size={15}/></button><ChevronUp size={17}/></div></div>{topics.filter(t => t.module_id === module.id).map(topic => <label className="topic-row" key={topic.id}><button className={topic.status === 'Completed' ? 'check checked' : 'check'} onClick={() => toggleTopic(topic)}>{topic.status === 'Completed' && <Check size={12}/>}</button><span className={topic.status === 'Completed' ? 'done' : ''}>{topic.title}</span><small>{topic.status}</small></label>)}<div className="topic-add"><input value={topicDrafts[module.id] || ''} onChange={e => setTopicDrafts(prev => ({ ...prev, [module.id]: e.target.value }))} onKeyDown={e => e.key === 'Enter' && addTopic(module.id)} placeholder="Add topic"/><button onClick={() => addTopic(module.id)}><Plus size={15}/></button></div></section>) : <div className="empty panel"><Plus size={28}/><b>Your curriculum is empty</b><span>Add your first module to begin tracking topics.</span></div>}</div>;
}
