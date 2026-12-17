import type { Product } from '@/lib/site';

export default function ProductList({ items }: { items: Product[] }) {
  return (
    <ul className="products">
      {items.map(({ name, status, text, href }) => (
        <li key={name}>
          <h3>{href ? <a href={href}>{name}</a> : name}</h3>
          <p>{text}</p>
          <span className="status">{status}</span>
        </li>
      ))}
    </ul>
  );
}
