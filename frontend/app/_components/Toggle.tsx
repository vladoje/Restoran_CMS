export function Toggle({
  state,
  setState,
}: {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
      <div>
        <p className="font-bold text-sm text-gray-800">Status salona</p>
        <p className="text-xs text-gray-500">
          {state ? "Salon radi po planu" : "Salon je zatvoren cijeli dan"}
        </p>
      </div>
      <button
        type="button"
        aria-label={state ? "Označi salon kao zatvoren" : "Označi salon kao otvoren"}
        aria-pressed={state}
        onClick={() => {
          setState((s) => !s);
        }}
        className={`flex h-7 w-14 items-center rounded-full p-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--restaurant-accent)] ${
          state
            ? "bg-[var(--restaurant-accent)] shadow-inner hover:bg-[var(--restaurant-accent-hover)]"
            : "bg-[var(--restaurant-border)] hover:bg-[var(--restaurant-bg-muted)]"
        }`}
      >
        <div
          className={`h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform duration-300 ${
            state ? "translate-x-7" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
