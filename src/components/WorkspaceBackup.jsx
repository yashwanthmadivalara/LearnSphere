import React, { useRef, useState } from 'react';
import { Download, FileJson, Upload } from 'lucide-react';

function saveFile(name, content, type) {
  const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}

export default function WorkspaceBackup({ data, setData, notify = () => {} }) {
  const input = useRef(null); const [preview, setPreview] = useState(null);
  const exportJson = () => saveFile(`learnsphere-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data }, null, 2), 'application/json');
  const exportMarkdown = () => saveFile('learnsphere-notes.md', (data.notes || []).map(n => `# ${n.title}\n\n${n.body}\n\n---\n`).join('\n'), 'text/markdown');
  const inspect = async e => { const file = e.target.files?.[0]; if (!file) return; try { const parsed = JSON.parse(await file.text()); if (!parsed.data?.courses || !parsed.data?.notes) throw new Error('This is not a LearnSphere backup'); setPreview(parsed.data); } catch (error) { notify(error.message); } };
  const importData = () => { if (!preview) return; setData(current => ({ ...current, ...preview })); setPreview(null); notify('Workspace imported'); };
  return <section className="panel backup-panel"><div className="panel-title"><h3>Data portability</h3><span className="muted">Protect and move your workspace</span></div><div className="backup-actions"><button className="secondary" onClick={exportJson}><FileJson size={15}/> Export JSON</button><button className="secondary" onClick={exportMarkdown}><Download size={15}/> Export notes Markdown</button><label className="secondary upload"><Upload size={15}/> Import backup<input ref={input} type="file" accept="application/json,.json" onChange={inspect}/></label></div>{preview&&<div className="import-preview"><b>Backup ready to import</b><span>{preview.courses?.length || 0} courses · {preview.notes?.length || 0} notes · {preview.tasks?.length || 0} tasks</span><div><button className="secondary" onClick={()=>setPreview(null)}>Cancel</button><button className="primary" onClick={importData}>Import data</button></div></div>}</section>;
}
