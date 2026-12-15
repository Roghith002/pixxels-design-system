import { CHAPTERS } from '@/lib/data';
export default function ChapterRail() {
  return (
    <nav className="chapter-rail" aria-label="Chapters">
      {CHAPTERS.map(([id, label]) => (
        <a key={id} href={`#${id}`} data-chapter={id} aria-label={label} title={label} />
      ))}
    </nav>
  );
}
