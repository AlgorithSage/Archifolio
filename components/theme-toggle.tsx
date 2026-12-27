"use client";

export function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage can be blocked; the switch still works for this visit */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="grid size-12 shrink-0 place-items-center border-l-2 border-edge hover:bg-accent hover:text-on-accent">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 3h18v18H3z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3h9v18h-9z" fill="currentColor" /></svg>
    </button>
  );
}
