export interface ObserverLogoProps {
  size?: number;
  className?: string;
}

/**
 * Circular 28x28 Observer-L GitHub avatar brand mark vendored locally at /images/avatar.jpg.
 */
export function ObserverLogo({ size = 28, className }: ObserverLogoProps) {
  return (
    <span
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '9999px',
        overflow: 'hidden',
        display: 'inline-block',
        flexShrink: 0,
      }}
    >
      <img
        src="/images/avatar.jpg"
        alt="Observer-L"
        width={size}
        height={size}
        className="brand-mark__img"
        loading="eager"
        decoding="async"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: '9999px',
          display: 'block',
        }}
      />
    </span>
  );
}
