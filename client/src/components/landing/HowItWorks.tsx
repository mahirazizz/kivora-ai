const steps = [
  {
    number: '01',
    title: 'Describe your idea',
    text: 'Share what you are selling, who it is for, and the tone you want to express.',
  },
  {
    number: '02',
    title: 'Let AI shape the narrative',
    text: 'Kivora structures the content into a persuasive, audience-centered interactive experience.',
  },
  {
    number: '03',
    title: 'Launch and iterate',
    text: 'Review, refine, and regenerate concepts until the preview feels aligned with your brand.',
  },
];

function HowItWorks() {
  return (
    <section className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A workflow built for modern product teams.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-5 text-3xl font-semibold text-indigo-300">{step.number}</div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
