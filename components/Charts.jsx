"use client";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function Chart({ title, data, x = "month" }) {
  return (
    <section className="card-surface p-4">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {!data.length ? <p className="grid h-56 place-items-center opacity-60">No data yet</p> : (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid vertical={false} stroke="#dce4df" />
              <XAxis dataKey={x} fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} width={55} />
              <Tooltip />
              <Bar dataKey="value" fill="#0f6b5c" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
export const Stat = ({ label, value }) => (
  <div className="card-surface border-l-4 !border-l-primary p-4"><p className="text-sm opacity-70">{label}</p><p className="text-2xl font-bold">{value}</p></div>
);
export const toRows = (object) => Object.entries(object).map(([name, value]) => ({ name: name === "approved" ? "active" : name, value }));
