import { ArrowUpRight, BrainCircuit, Wand2 } from 'lucide-react';

const featureList = [
  {
    icon: Wand2,
    title: 'AI-generated experience flows',
    text: 'Convert a rough brand idea into a tailored, high-converting interactive story in moments.',
  },
  {
    icon: BrainCircuit,
    title: 'Audience-aware messaging',
    text: 'Tune the voice, value, and structure to fit the right audience without manual rewriting.',
  },
  {
    icon: ArrowUpRight,
    title: 'Launch-ready storytelling',
    text: 'Turn product detail into conversion-conscious experiences across landing, product, and campaign journeys.',
  },
];

function Features() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">What Kivora does</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Build experiences that feel made for your audience.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featureList.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft">
              <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
