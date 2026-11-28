export function extractWikiLinks(body = '') {
  return [...body.matchAll(/\[\[([^\]]+)\]\]/g)].map(match => match[1].trim()).filter(Boolean);
}

export function findBacklinks(note, notes = []) {
  if (!note) return [];
  return notes.filter(candidate => candidate.id !== note.id && extractWikiLinks(candidate.body).some(link => link.toLowerCase() === note.title.toLowerCase()));
}
