import { useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

export function FaqPage() {
  const { navigate } = useRouter();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [query, setQuery] = useState('');

  const filtered = FAQ_ITEMS.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <PageHeader
        kicker="Answers & Clarity"
        title="Frequently Asked Questions"
        subtitle="Clear answers regarding DANSCO's public profile, building project enquiries, quotations, and diaspora planning."
        currentLabel="Frequently Asked Questions"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="relative mb-8">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter questions..."
              aria-label="Filter frequently asked questions"
              className="w-full pl-10 pr-4 py-3 bg-[#F4F5F7] border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
            />
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-xs font-medium text-[#375A7F] block mb-1">
                        {item.category}
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-bold text-[#18232D]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 mt-2 transition-transform ${
                        isOpen ? 'rotate-180 text-[#E87524]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-6 bg-[#F4F5F7] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#18232D]">
                Have a Specific Project Question?
              </h2>
              <p className="text-sm text-slate-600">
                Reach out directly or outline your project specifications in our quotation planner.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#18232D] hover:bg-[#233240] text-white text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 text-[#E87524]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
