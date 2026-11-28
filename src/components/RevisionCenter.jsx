import React, { useMemo, useState } from 'react';
import { Brain, Check, ChevronRight, Clock3, Plus, X } from 'lucide-react';
import { scheduleNextReview, REVIEW_QUALITY } from '../utils/spacedRepetition';

export default function RevisionCenter({ data, setData, notify = () => {} }) {
  const [showSchedule, setShowSchedule] = useState(false);
  const [title, setTitle] = useState('');
  const [reviewing, setReviewing] = useState(null);
  const revisions = data.revisions || [];
  const due = revisions.filter(r => r.status !== 'Completed');
  const schedule = revision => {
    if (!title.trim()) return;
    setData(d => ({ ...d, revisions: [...d.revisions, { id: Date.now(), title, course: 'Personal learning', date: 'Today', status: 'Due', intervalDays: 0, repetitions: 0, easeFactor: 2.5, notifyEnabled: true, reminderMinutes: 10 }] }));
    setTitle(''); setShowSchedule(false); notify('Revision scheduled');
  };
  const review = (revision, quality) => {
    const next = scheduleNextReview(revision, quality);
    const historyEntry = { reviewedAt: new Date().toISOString(), quality, previousInterval: revision.intervalDays || 0, nextInterval: next.intervalDays };
    setData(d => ({ ...d, revisions: d.revisions.map(r => r.id === revision.id ? { ...r, ...next, date: next.nextReviewAt.slice(0, 10), status: quality === REVIEW_QUALITY.AGAIN ? 'Due' : 'Scheduled', history: [...(r.history || []), historyEntry] } : r) }));
    setReviewing(null); notify(`Next revision in ${next.intervalDays} day${next.intervalDays === 1 ? '' : 's'}`);
  };
  const completed = useMemo(() => revisions.filter(r => r.status === 'Completed').length, [revisions]);
  return <><div className="page-head"><div><div className="eyebrow">Remember what you learn</div><h1>Revision center</h1><p>Use short reviews at the right intervals to build durable memory.</p></div><button className="primary" onClick={() => setShowSchedule(true)}><Plus size={16}/> Schedule revision</button></div><div className="revision-banner"><Brain size={24}/><div><b>{due.length} revisions in your queue</b><span>{completed} completed · SM-2 scheduling enabled</span></div><button className="secondary" onClick={() => setReviewing(due[0] || null)}>Start review</button></div><div className="panel revision-list"><div className="panel-title"><h3>Your revision queue</h3><button onClick={() => notify('Choose a review quality to reschedule each item')}>SM-2 guidance <ChevronRight size={14}/></button></div>{due.length ? due.map(r => <div className="revision-row" key={r.id}><div className="revision-date"><b>{String(r.date || 'Today').slice(-2)}</b><span>REVIEW</span></div><div><b>{r.title}</b><span>{r.course} · {r.intervalDays || 0} day interval · ease {r.easeFactor || 2.5} · {r.history?.length || 0} reviews</span></div><span className="status due">{r.status}</span><button className="secondary" onClick={() => setReviewing(r)}>Review</button></div>) : <div className="empty compact"><Check size={26}/><span>You are caught up.</span></div>}</div>{showSchedule && <div className="overlay"><div className="modal"><button className="modal-close" onClick={() => setShowSchedule(false)}><X size={18}/></button><div className="eyebrow">Spaced repetition</div><h2>Schedule revision</h2><label>Topic or skill<input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. SQL joins"/></label><div className="modal-actions"><button className="secondary" onClick={() => setShowSchedule(false)}>Cancel</button><button className="primary" disabled={!title.trim()} onClick={schedule}>Schedule</button></div></div></div>}{reviewing && <div className="overlay"><div className="modal review-modal"><button className="modal-close" onClick={() => setReviewing(null)}><X size={18}/></button><div className="eyebrow">Active review</div><h2>{reviewing.title}</h2><p>How well did you recall this?</p><div className="quality-grid"><button onClick={() => review(reviewing, REVIEW_QUALITY.AGAIN)}><b>Again</b><span>1 day</span></button><button onClick={() => review(reviewing, REVIEW_QUALITY.HARD)}><b>Hard</b><span>Shorter interval</span></button><button onClick={() => review(reviewing, REVIEW_QUALITY.GOOD)}><b>Good</b><span>Next interval</span></button><button onClick={() => review(reviewing, REVIEW_QUALITY.EASY)}><b>Easy</b><span>Longer interval</span></button></div></div></div>}</>;
}
