import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel rounded-[32px] border border-slate-200/80 p-6 shadow-soft sm:p-8 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
                <Sparkles size={14} />
                AI-powered experience builder
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Kivora AI
              </h1>
              <p className="mt-4 max-w-xl text-xl font-medium text-slate-600">
                Turn ideas into interactive experiences.
              </p>
              <p className="mt-5 max-w-lg text-base text-slate-600 sm:text-lg">
                Transform simple product ideas into personalized digital experiences with the power of generative AI.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/projects/new">
                  <Button variant="primary" icon={<ArrowRight size={16} />}>
                    Create an Experience
                  </Button>
                </Link>
                <Button variant="ghost" icon={<Play size={16} />} className="border border-slate-200 bg-white">
                  Explore Demo
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <span>16k+ experiences generated</span>
                <span>4.9/5 product teams</span>
                <span>2.5x engagement lift</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 right-10 h-28 w-28 rounded-full bg-indigo-500/12 blur-3xl" />
              <div className="absolute -bottom-8 left-8 h-32 w-32 rounded-full bg-violet-400/10 blur-3xl" />
              <div className="animate-float relative rounded-[28px] border border-slate-200 bg-slate-950 p-4 shadow-soft">
                <div className="rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.55),_rgba(15,23,42,1)_45%,_rgba(15,23,42,1)_100%)] p-5">
                  <div className="mb-5 flex items-center justify-between text-xs text-slate-300">
                    <span>Campaign preview</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">Live</span>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.2em] text-indigo-300">Launch</p>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Move Smarter. Live Stronger.</h2>
                    <p className="mt-3 max-w-xs text-sm text-slate-300">
                      Technology designed around your everyday life.
                    </p>
                    <div className="mt-6 space-y-3">
                      {['Long-lasting battery', 'Built-in GPS', 'Advanced fitness tracking'].map((benefit) => (
                        <div key={benefit} className="flex items-center gap-3 text-sm text-slate-200">
                          <span className="inline-block h-2 w-2 rounded-full bg-indigo-400" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="mt-6 inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:translate-x-1"
                    >
                      Explore Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
