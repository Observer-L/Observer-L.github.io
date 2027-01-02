export interface ObserverLogoProps {
  size?: number;
  className?: string;
}

/**
 * Crisp 28x28 solid #0b0b0b geometric Observer-L monogram SVG matching public/favicon.svg.
 */
export function ObserverLogo({ size = 28, className }: ObserverLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="6" fill="#0b0b0b" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14 5.5C9.30558 5.5 5.5 9.30558 5.5 14C5.5 18.6944 9.30558 22.5 14 22.5C18.6944 22.5 22.5 18.6944 22.5 14C22.5 9.30558 18.6944 5.5 14 5.5ZM14 9.25C11.3766 9.25 9.25 11.3766 9.25 14C9.25 16.6234 11.3766 18.75 14 18.75H19V15.75H14C13.0335 15.75 12.25 14.9665 12.25 14C12.25 13.0335 13.0335 12.25 14 12.25C14.9665 12.25 15.75 13.0335 15.75 14H19C19 11.3766 16.6234 9.25 14 9.25Z"
        fill="#ffffff"
      />
    </svg>
  );
}
