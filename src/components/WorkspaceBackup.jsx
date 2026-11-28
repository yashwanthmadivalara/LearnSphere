import React, { useRef, useState } from 'react';
import { Download, FileJson, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';

function saveFile(name, content, type) {
  const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}

export default function WorkspaceBackup({ data, setData, notify = () => {} }) {
  const input = useRef(null); const [preview, setPreview] = useState(null);
  const exportJson = async () => {
    const userId = globalThis.__learnsphereUserId;
    let extended = {};
    if (supabase && userId) {
      const tables = ['assessments', 'assessment_attempts', 'learning_activity', 'study_sessions'];
      const results = await Promise.all(tables.map(table => supabase.from(table).select('*').eq('user_id', userId)));
      tables.forEach((table, index) => { extended[table] = results[index].data || []; });
      const profile = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
      extended.profile = profile.data || null;
    }
    saveFile(`learnsphere-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), data, extended }, null, 2), 'application/json');
  };
  const exportMarkdown = () => saveFile('learnsphere-notes.md', (data.notes || []).map(n => `# ${n.title}\n\n${n.body}\n\n---\n`).join('\n'), 'text/markdown');
  const inspect = async e => { const file = e.target.files?.[0]; if (!file) return; try { const parsed = JSON.parse(await file.text()); if (!parsed.data?.courses || !parsed.data?.notes) throw new Error('This is not a LearnSphere backup'); setPreview({ data: parsed.data, extended: parsed.extended || {} }); } catch (error) { notify(error.message); } };
  const mergeById = (current = [], incoming = []) => { const merged = new Map(current.map(item => [String(item.id), item])); incoming.forEach(item => { if (!merged.has(String(item.id))) merged.set(String(item.id), item); }); return [...merged.values()]; };
  const importData = async () => { if (!preview) return; const incoming = preview.data; setData(current => ({ ...current, ...incoming, courses: mergeById(current.courses, incoming.courses), notes: mergeById(current.notes, incoming.notes), tasks: mergeById(current.tasks, incoming.tasks), resources: mergeById(current.resources, incoming.resources), practice: mergeById(current.practice, incoming.practice), revisions: mergeById(current.revisions, incoming.revisions) })); const userId = globalThis.__learnsphereUserId; if (supabase && userId) { for (const table of ['assessments', 'assessment_attempts', 'learning_activity', 'study_sessions']) { const rows = preview.extended?.[table] || []; if (rows.length) await supabase.from(table).upsert(rows.map(row => ({ ...row, user_id: userId })), { onConflict: 'id', ignoreDuplicates: true }); } } setPreview(null); notify('Workspace imported without replacing existing records'); };
  return <section className="panel backup-panel"><div className="panel-title"><h3>Data portability</h3><span className="muted">Protect and move your workspace</span></div><div className="backup-actions"><button className="secondary" onClick={exportJson}><FileJson size={15}/> Export JSON</button><button className="secondary" onClick={exportMarkdown}><Download size={15}/> Export notes Markdown</button><label className="secondary upload"><Upload size={15}/> Import backup<input ref={input} type="file" accept="application/json,.json" onChange={inspect}/></label></div>{preview&&<div className="import-preview"><b>Backup ready to import</b><span>{preview.data.courses?.length || 0} courses · {preview.data.notes?.length || 0} notes · {preview.data.tasks?.length || 0} tasks · {preview.extended.assessments?.length || 0} assessments</span><div><button className="secondary" onClick={()=>setPreview(null)}>Cancel</button><button className="primary" onClick={importData}>Merge data</button></div></div>}</section>;
}
