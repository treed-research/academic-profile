export default function Figure({ src, alt, caption, width, height, priority = false, className = "", ...rest }) {
  return (
    <figure className={`min-w-0 ${className}`} {...rest}>
      <div className="overflow-hidden border border-rule bg-field">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="h-auto w-full max-w-full object-contain"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 max-w-[68ch] font-sans text-[0.8125rem] leading-snug text-pretty text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
