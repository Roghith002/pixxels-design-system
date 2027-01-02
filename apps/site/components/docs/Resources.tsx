import BrandLogo, { type BrandId } from './BrandLogo';

export type Resource = { id: BrandId; label: string; href: string };

/** Where a component is available, as a row of white pills. Only resources that have a link. */
export default function Resources({ items }: { items: Resource[] }) {
  return (
    <ul className="dx-res" aria-label="Resources">
      {items.map((i) => (
        <li key={i.id}>
          <a href={i.href} target="_blank" rel="noreferrer">
            <BrandLogo id={i.id} size={18} />
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
