export function Switch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`switch ${checked ? "switch-on" : ""}`}
    >
      <span />
    </button>
  );
}
