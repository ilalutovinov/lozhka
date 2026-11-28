// Логотип «Ложка»: зелёный круг с ложкой.
export default function Spoon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#1FD16B" />
      <g transform="rotate(35 20 20)" fill="#06210F"><ellipse cx="20" cy="13" rx="5.2" ry="7" /><rect x="18.4" y="18" width="3.2" height="14" rx="1.6" /></g>
    </svg>
  );
}
