"use client";
import type { ProjectModule } from "@/app/data/projects";
import { useState } from "react";

/* Les modules d'un projet en accordéon : un seul ouvert à la fois, le premier au chargement */
export const ModuleAccordion = ({ modules }: { modules: ProjectModule[] }) => {
  const [open, setOpen] = useState(0);

  return (
    <div className="w-full flex flex-col gap-4">
      {modules.map((module, i) => {
        const on = open === i;
        return (
          <div key={module.title} className="flex gap-3.5 md:gap-6 items-start">
            <div className="flex-none w-12 h-12 md:w-14 md:h-14 rounded-full grad-vert text-white font-extrabold text-base md:text-lg flex items-center justify-center shadow-[0_10px_24px_rgba(90,140,20,0.3)] mt-1">
              {i === 0 ? "★" : i}
            </div>
            <div
              className={`flex-1 bg-white/90 rounded-3xl shadow-[0_18px_44px_rgba(60,90,30,0.1)] transition-all ${
                on ? "shadow-[0_24px_52px_rgba(60,90,30,0.16)]" : "hover:-translate-y-0.5"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(on ? -1 : i)}
                aria-expanded={on}
                className="w-full text-left bg-transparent border-none cursor-pointer font-outfit py-5 px-5 md:px-7 flex flex-col gap-2"
              >
                <span className="flex justify-between items-center gap-3">
                  <span className="flex items-center gap-3">
                    <span className="text-lg md:text-xl font-bold text-[#24310f]">{module.title}</span>
                    {!on && <span className="cuedot"></span>}
                  </span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#567d0e"
                    strokeWidth="2.5"
                    className="flex-none transition-transform duration-300"
                    style={{ transform: on ? "rotate(90deg)" : "rotate(0deg)" }}
                  >
                    <path d="M9 5 L16 12 L9 19"></path>
                  </svg>
                </span>
                <span className="text-[15px] leading-relaxed text-[#55613f]">{module.summary}</span>
              </button>
              <div
                className="grid transition-all duration-500"
                style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="flex flex-col gap-4 px-5 md:px-7 pb-6">
                    {module.points && (
                      <ul className="flex flex-col gap-2 list-none p-0 m-0">
                        {module.points.map((point) => (
                          <li key={point} className="flex gap-2.5 text-[15px] leading-relaxed text-[#3a4433]">
                            <span className="flex-none mt-2.5 w-2 h-2 rounded-full bg-[#6fb50a]"></span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                    {module.url && (
                      <a
                        href={module.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start inline-flex items-center gap-2 grad-vert text-white text-sm font-bold py-2.5 px-5 rounded-full shadow-[0_8px_20px_rgba(90,140,20,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(90,140,20,0.3)]"
                      >
                        {module.urlLabel ?? "Voir le site"}
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12 L19 12 M13 6 L19 12 L13 18"></path>
                        </svg>
                      </a>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {module.stack.map((item) => (
                        <span key={item} className="bg-[#f4f9e8] text-[#4a7010] rounded-full py-1 px-3 text-xs font-semibold">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
