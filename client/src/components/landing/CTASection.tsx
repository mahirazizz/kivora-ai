import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

function CTASection() {
  return (
    <section className="px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-indigo-100 bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-500 p-8 text-white shadow-soft sm:p-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">Ready to build</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Turn your next idea into a memorable experience.</h2>
          </div>
          <Link to="/projects/new">
            <Button variant="secondary" className="bg-white text-indigo-700 hover:bg-slate-100">
              Start creating
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
