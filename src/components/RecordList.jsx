export default function RecordList({ rows }) {
  return (
    <dl className="mt-4">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 gap-0.5 border-t border-rule py-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6"
        >
          <dt className="font-sans text-xs font-medium tracking-[0.12em] text-muted uppercase">{row.label}</dt>
          <dd className="min-w-0 text-pretty">
            {row.href ? (
              <a href={row.href} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                {row.value}
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
