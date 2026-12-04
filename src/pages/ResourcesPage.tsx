import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react';
import { CONSTRUCTION_RESOURCES, ResourceArticle } from '../data/siteContent';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

export function ResourcesPage() {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);

  const categories = ['All', ...Array.from(new Set(CONSTRUCTION_RESOURCES.map((a) => a.category)))];

  const filteredArticles = CONSTRUCTION_RESOURCES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.sections.some((s) => s.paragraphs.some((p) => p.toLowerCase().includes(q)));
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        kicker="Knowledge Base"
        title="Construction Resources"
        subtitle="Practical educational guides on planning, budgeting, designing, and coordinating building projects in Ghana."
        currentLabel="Construction Resources"
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          {activeArticle ? (
            <article className="max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#375A7F] hover:text-[#18232D] mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Resources</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <span className="font-semibold text-[#E87524]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#18232D]">
                {activeArticle.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed pb-6 border-b border-slate-200">
                {activeArticle.summary}
              </p>

              <div className="mt-8 space-y-8">
                {activeArticle.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-3">
                    <h3 className="font-display text-2xl font-bold text-[#18232D]">
                      {sec.heading}
                    </h3>
                    {sec.paragraphs.map((p) => (
                      <p key={p} className="text-slate-700 leading-relaxed text-base">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-10 p-6 bg-[#F4F5F7] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold text-[#18232D]">
                    Planning a Building Project in Ghana?
                  </p>
                  <p className="text-sm text-slate-600">
                    Use our interactive project planner to prepare a structured enquiry.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/quote')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E87524] hover:bg-[#d46418] text-white text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ) : (
            <>
              {/* Search & Category Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
                <div className="relative w-full md:max-w-sm">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search building guides..."
                    aria-label="Search construction resources"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F4F5F7] border border-slate-300 text-sm focus:outline-none focus:border-[#18232D]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                        selectedCategory === cat
                          ? 'bg-[#18232D] text-white'
                          : 'bg-[#F4F5F7] text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="py-12 text-center border border-slate-200 bg-[#F4F5F7]">
                  <p className="font-display text-2xl font-bold text-[#18232D]">
                    No Matching Guides Found
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Try clearing your search filter to view all seven guides.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.map((article) => (
                    <article
                      key={article.id}
                      className="border border-slate-200 bg-white p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                          <span className="font-semibold text-[#E87524]">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h2 className="font-display text-2xl font-bold text-[#18232D]">
                          {article.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(article)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#18232D] hover:text-[#E87524] transition-colors"
                        >
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          <span>Read Guide</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
