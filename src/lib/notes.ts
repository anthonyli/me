import { getCollection, type CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;

export async function allNotes(): Promise<Note[]> {
  const notes = await getCollection("notes");
  return notes.sort((a, b) => {
    if (a.data.date !== b.data.date) return a.data.date < b.data.date ? 1 : -1;
    return a.data.title.localeCompare(b.data.title, "zh");
  });
}

export function categories(notes: Note[]) {
  return [...new Set(notes.map((note) => note.data.category))].sort((a, b) => a.localeCompare(b, "zh"));
}

export function tags(notes: Note[]) {
  return [...new Set(notes.flatMap((note) => note.data.tags))].sort((a, b) => a.localeCompare(b, "zh"));
}

export function notesInCategory(notes: Note[], category: string) {
  return notes.filter((note) => note.data.category === category);
}

export function notesWithTag(notes: Note[], tag: string) {
  return notes.filter((note) => note.data.tags.includes(tag));
}

export function notePath(note: Note) {
  return `/notes/${note.id}`;
}

function segment(value: string) {
  return encodeURIComponent(value);
}

export function tagPath(tag: string) {
  return `/notes/tag/${segment(tag)}`;
}

// Keep every static route for bookmarks. Only offer filters that group multiple notes.
export function sharedTags(notes: Note[]) {
  return tags(notes).filter(value => notesWithTag(notes, value).length > 1);
}
