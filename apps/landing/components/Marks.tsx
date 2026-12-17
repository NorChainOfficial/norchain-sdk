import Image from 'next/image';

// Other projects' marks are only used where the text is about that project.
const marks = {
  NorChain: <Image src="/favicon.png" alt="" width={294} height={308} priority />,
  Ethereum: (
    <svg viewBox="0 0 784.37 1277.38" aria-hidden="true">
      <path fill="#343434" d="M392.07 0l-8.57 29.11v844.63l8.57 8.55 392.06-231.75z" />
      <path fill="#8c8c8c" d="M392.07 0L0 650.54l392.07 231.75V472.33z" />
      <path fill="#3c3c3b" d="M392.07 956.52l-4.83 5.89v300.87l4.83 14.1 392.3-552.49z" />
      <path fill="#8c8c8c" d="M392.07 1277.38V956.52L0 724.89z" />
      <path fill="#141414" d="M392.07 882.29l392.06-231.75-392.06-178.21z" />
      <path fill="#393939" d="M0 650.54l392.07 231.75V472.33z" />
    </svg>
  ),
  'BNB Smart Chain': (
    <svg viewBox="0 0 126.61 126.61" aria-hidden="true">
      <path
        fill="#f0b90b"
        d="M38.73 53.2l24.59-24.58 24.6 24.6 14.3-14.31L63.32 0l-38.9 38.9zM0 63.31L14.3 49l14.31 14.31-14.31 14.3zM38.73 73.41L63.32 98l24.6-24.6 14.31 14.29-38.91 38.92-38.91-38.88-.02-.02zM98 63.31L112.3 49l14.31 14.3-14.31 14.32zM77.83 63.3L63.32 48.78 48.81 63.28l14.51 14.5z"
      />
    </svg>
  ),
};

export type MarkName = keyof typeof marks;

export function Mark({ name }: { name: MarkName }) {
  return <span className="mark">{marks[name]}</span>;
}

/** Two networks and the line between them. */
export function MarkPair({
  from,
  to,
  label,
  paused,
}: {
  from: MarkName;
  to: MarkName;
  label: string;
  paused?: boolean;
}) {
  return (
    <div className={paused ? 'pair paused' : 'pair'}>
      <figure>
        <Mark name={from} />
        <figcaption>{from}</figcaption>
      </figure>
      <p>{label}</p>
      <figure>
        <Mark name={to} />
        <figcaption>{to}</figcaption>
      </figure>
    </div>
  );
}
