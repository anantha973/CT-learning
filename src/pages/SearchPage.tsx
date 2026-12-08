import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FORMULA_ENTRIES } from '../content/formulas';
import { GLOSSARY_ENTRIES } from '../content/glossary';
import { ALL_TOPICS_DATA } from '../content/topics';
import { runGlobalSearch, type SearchHit } from '../lib/search';
import { RichText } from '../components/study/MathFormula';

type CategoryFilter = 'All' | SearchHit['category'];

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');

  const allHits = useMemo(
    () => runGlobalSearch(query, ALL_TOPICS_DATA, GLOSSARY_ENTRIES, FORMULA_ENTRIES),
    [query]
  );

  const visibleHits = useMemo(
    () =>
      category === 'All' ? allHits : allHits.filter((h) => h.category === category),
    [allHits, category]
  );

  const categories: CategoryFilter[] = [
    'All',
    'Topic',
    'Concept',
    'Glossary',
    'Formula',
    'Question',
  ];

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          Module F · Global Search
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Search Syllabus
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Search across topic pages, concepts (English and German terms), glossary
          entries, formulas, and retrieval questions.
        </p>
      </header>

      <div className="space-y-4">
        <div className="relative max-w-2xl">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. Hounsfield, Lambert-Beer, Kaczmarz, Sinogram, Ram-Lak..."
            className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {query.trim().length < 2 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
          {ALL_TOPICS_DATA.length === 0
            ? 'Search is wired and ready. Once the unlocked OvGU lecture PDFs are ingested, every slide concept, glossary term, formula, and quiz item will appear here instantly.'
            : 'Type at least 2 characters to search across all syllabus content.'}
        </div>
      ) : visibleHits.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
          No matches found for &ldquo;{query.trim()}&rdquo;.
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {visibleHits.length} {visibleHits.length === 1 ? 'result' : 'results'}
          </p>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {visibleHits.map((hit) => (
              <a
                key={hit.id}
                href={hit.routeHash}
                className="block p-5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors space-y-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-sky-700 dark:text-sky-400">
                    {hit.category}
                  </span>
                  {hit.sourceTag && <span className="font-mono">{hit.sourceTag}</span>}
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  <RichText text={hit.title} />
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  <RichText text={hit.snippet} />
                </p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
