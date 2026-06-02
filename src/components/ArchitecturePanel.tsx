import { Boxes, Database, RadioTower } from "lucide-react";
import { architectureItems } from "@/lib/data";

export function ArchitecturePanel() {
  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="architecture">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Architecture</p>
      <h2 className="mt-1 text-2xl font-black text-pengu-navy">Ready for the real backend</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-white/82 p-4 shadow-sm">
          <Boxes className="text-ice-500" />
          <h3 className="mt-3 font-black text-pengu-navy">Frontend</h3>
          <p className="mt-1 text-sm text-pengu-dusk">Responsive Next.js app router with feature modules and client-side motion.</p>
        </div>
        <div className="rounded-2xl bg-white/82 p-4 shadow-sm">
          <Database className="text-ice-500" />
          <h3 className="mt-3 font-black text-pengu-navy">Supabase</h3>
          <p className="mt-1 text-sm text-pengu-dusk">Auth, Postgres, storage, RLS policies, and typed data access.</p>
        </div>
        <div className="rounded-2xl bg-white/82 p-4 shadow-sm">
          <RadioTower className="text-ice-500" />
          <h3 className="mt-3 font-black text-pengu-navy">Realtime</h3>
          <p className="mt-1 text-sm text-pengu-dusk">Presence channels for timers, reactions, room resources, and colony updates.</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-2 text-sm text-pengu-dusk md:grid-cols-2">
        {architectureItems.map((item) => (
          <li className="rounded-2xl bg-white/70 px-4 py-3" key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
