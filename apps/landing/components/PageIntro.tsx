import type { ReactNode } from 'react';

interface Props {
  title: string;
  /** Something that shows what the page is about. Leave it out rather than decorate. */
  art?: ReactNode;
  children: ReactNode;
}

export default function PageIntro({ title, art, children }: Props) {
  return (
    <div className={art ? 'intro wrap with-art' : 'intro wrap'}>
      <div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      {art && <div className="art">{art}</div>}
    </div>
  );
}
