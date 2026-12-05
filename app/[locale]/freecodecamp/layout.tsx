import type { ReactNode } from "react";
import { GraduationCap } from "lucide-react";
import { FREECODECAMP_CREDIT } from "@/lib/freecodecamp";

/**
 * Nested layout for the whole freeCodeCamp track. The exact non-affiliation
 * credit is rendered here so every page of the track shows it, including the
 * hub, courses, lessons, review and exams.
 */
export default function FreecodecampLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      {children}
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <p className="flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-xs leading-7 text-slate-500">
          <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
          <span>{FREECODECAMP_CREDIT}</span>
        </p>
      </div>
    </div>
  );
}
