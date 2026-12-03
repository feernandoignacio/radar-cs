// Logo do Hesed: os arcos são o abrigo e o ponto é o cliente cuidado.
// Hesed é a palavra hebraica para cuidado fiel, a lealdade que permanece.
export function BrandLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <rect width="120" height="120" rx="28" fill="#0e6b57" />
      <path
        d="M30 88 V56 A30 30 0 0 1 90 56 V88"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M44 88 V60 A16 16 0 0 1 76 60 V88"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="60" cy="76" r="9" fill="#9ff0c9" />
    </svg>
  );
}
