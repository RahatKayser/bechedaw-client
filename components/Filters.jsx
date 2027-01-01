"use client";
export default function Filters({ onApply, search = "Search", selects = [], dates }) {
  return (
    <form className="mb-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); onApply(Object.fromEntries(new FormData(e.currentTarget))); }}>
      <input name="q" placeholder={search} aria-label={search} className="input input-sm" />
      {selects.map(([name, label, options]) => (
        <select key={name} name={name} aria-label={label} className="select select-sm w-auto">
          <option value="">{label}</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ))}
      {dates && ["from", "to"].map((n) => <label key={n} className="input input-sm w-auto capitalize">{n}<input type="date" name={n} /></label>)}
      <button className="btn btn-sm btn-primary">Apply</button>
    </form>
  );
}
