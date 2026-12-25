export const column = "mx-auto w-full min-w-0 max-w-5xl px-5 sm:px-6";

export default function Frame({ className = "", children }) {
  return <div className={`${column} ${className}`}>{children}</div>;
}
