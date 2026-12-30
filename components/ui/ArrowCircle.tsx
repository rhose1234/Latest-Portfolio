/** A round arrow button look, for use inside a link. It turns pink when the nearest .group is hovered. */
export default function ArrowCircle({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-crimson text-light-red transition duration-300 group-hover:bg-vivid-pink group-hover:text-white ${className}`}>
      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
      </svg>
    </span>
  );
}
