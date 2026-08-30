import { CheckCircle2, PlayCircle } from "lucide-react";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CTASection from "../components/landing/CTASection";

const exampleFeatures = [
  "Audience-aware brand voice",
  "Responsive product storytelling",
  "Conversion-focused CTAs",
];

function Landing() {
  return (
    <div className="pb-10">
      <header className="border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
              K
            </div>
            <div className="text-lg font-semibold text-slate-900">
              Kivora AI
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Product
            </button>
            <button
              type="button"
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Pricing
            </button>
            <a
              href="/login"
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              Sign in
            </a>
            <a
              href="/register"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Get started
            </a>
          </div>
        </div>
      </header>

      <Hero />
      <Features />
      <HowItWorks />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Example interactive experience
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              A campaign that feels personal from the first tap.
            </h2>
            <div className="mt-6 space-y-4">
              {exampleFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <CheckCircle2 className="mt-0.5 text-indigo-600" size={18} />
                  <span className="text-sm text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-4 shadow-soft sm:p-5">
            <div className="rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.45),_rgba(15,23,42,1)_45%,_rgba(15,23,42,1)_100%)] p-6">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Preview</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
                  Interactive
                </span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold text-white">
                Be the first to feel it.
              </h3>
              <p className="mt-3 max-w-md text-sm text-slate-300">
                Build emotional, responsive product stories tuned to the people
                who matter most.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  Smart onboarding
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  Conversion UX
                </span>
              </div>
              <button
                type="button"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:translate-x-1"
              >
                <PlayCircle size={16} />
                Watch demo
              </button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />

      <footer className="px-4 pb-8 pt-2 text-slate-600 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="text-sm">© 2026 Kivora AI</div>
          <div className="flex items-center gap-6 text-sm">
            <a href="/login" className="hover:text-slate-900">
              Login
            </a>
            <a href="/register" className="hover:text-slate-900">
              Register
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
