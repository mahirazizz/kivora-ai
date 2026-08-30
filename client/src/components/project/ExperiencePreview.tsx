import { ArrowRight, Sparkles } from 'lucide-react';
import type { GeneratedExperience } from '../../types/project';

interface ExperiencePreviewProps {
  experience: GeneratedExperience;
}

function ExperiencePreview({ experience }: ExperiencePreviewProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950 shadow-soft">
      <div className="bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.38),_rgba(15,23,42,1)_42%,_rgba(15,23,42,1)_100%)] p-5 sm:p-8">
        <div className="rounded-[22px] border border-white/10 bg-white/5 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
              <Sparkles size={12} />
              {experience.audience}
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200">
              {experience.visualStyle}
            </div>
          </div>

          <h3 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{experience.headline}</h3>
          <p className="mt-3 max-w-lg text-base text-slate-300">{experience.subheadline}</p>

          <div className="mt-6 space-y-3">
            {experience.benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 text-sm text-slate-200">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-400" />
                {benefit}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:translate-x-1 hover:bg-slate-100"
          >
            {experience.cta}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExperiencePreview;
