export const isNote = (entry: any): boolean => entry.data.kind === 'note';
export const isArticle = (entry: any): boolean => !isNote(entry);

export const byDateDesc = (a: any, b: any): number =>
  new Date(b.data.date).getTime() - new Date(a.data.date).getTime();

export function formatNoteDate(date: Date | string): string {
  return new Date(date).toISOString().slice(0, 10).replace(/-/g, '/');
}

export function plainExcerpt(markdown: string, max = 160): string {
  const text = (markdown ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/gi, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*_`~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}
