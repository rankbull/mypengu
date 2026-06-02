"use client";

import { FileImage, FileText, Link2, Upload } from "lucide-react";
import { resources } from "@/lib/data";

const icons = {
  note: FileText,
  image: FileImage,
  pdf: FileText,
  link: Link2
};

export function ResourceSection() {
  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="resources">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Resources</p>
          <h2 className="mt-1 text-2xl font-black text-pengu-navy">Notes worth saving</h2>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pengu-navy px-4 py-3 text-sm font-bold text-white shadow-cozy">
          <Upload size={16} />
          Upload
        </button>
      </div>

      <div className="space-y-3">
        {resources.map((resource) => {
          const Icon = icons[resource.kind];
          return (
            <article className="flex items-center gap-3 rounded-2xl bg-white/82 p-4 shadow-sm" key={resource.id}>
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ice-100 text-ice-500">
                <Icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-black text-pengu-navy">{resource.title}</h3>
                <p className="text-sm text-pengu-dusk">{resource.owner} · {resource.createdAt} · {resource.savedBy} saves</p>
              </div>
              <button className="rounded-full bg-ice-50 px-3 py-2 text-sm font-bold text-pengu-dusk">Save</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
