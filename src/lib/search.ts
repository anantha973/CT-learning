import type { FormulaEntry, GlossaryEntry, TopicData } from '../types/study';

export interface SearchHit {
  id: string;
  category: 'Topic' | 'Concept' | 'Glossary' | 'Formula' | 'Question';
  title: string;
  snippet: string;
  sourceTag?: string;
  routeHash: string;
}

export function runGlobalSearch(
  query: string,
  topics: TopicData[],
  glossary: GlossaryEntry[],
  formulas: FormulaEntry[]
): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];

  for (const t of topics) {
    if (
      t.meta.title.toLowerCase().includes(q) ||
      t.meta.goal.toLowerCase().includes(q) ||
      t.skimBox.bullets.some((b) => b.text.toLowerCase().includes(q))
    ) {
      hits.push({
        id: `topic:${t.meta.id}`,
        category: 'Topic',
        title: `${t.meta.order}. ${t.meta.title}`,
        snippet: t.meta.goal,
        sourceTag: t.meta.sourceLectures.join(', '),
        routeHash: `#/topic/${t.meta.id}`,
      });
    }

    for (const c of t.concepts) {
      if (
        c.name.toLowerCase().includes(q) ||
        (c.germanTerm && c.germanTerm.toLowerCase().includes(q)) ||
        c.definition.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `concept:${c.id}`,
          category: 'Concept',
          title: c.germanTerm ? `${c.name} (${c.germanTerm})` : c.name,
          snippet: c.definition,
          sourceTag: c.sourceTags.join(', '),
          routeHash: `#/topic/${t.meta.id}`,
        });
      }
    }

    for (const qq of t.quiz) {
      if (
        qq.prompt.toLowerCase().includes(q) ||
        qq.explanation.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `quiz:${qq.id}`,
          category: 'Question',
          title: qq.prompt,
          snippet: qq.explanation,
          sourceTag: qq.sourceTag,
          routeHash: `#/topic/${t.meta.id}`,
        });
      }
    }
  }

  for (const g of glossary) {
    if (
      g.term.toLowerCase().includes(q) ||
      (g.germanTerm && g.germanTerm.toLowerCase().includes(q)) ||
      g.definition.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `glossary:${g.id}`,
        category: 'Glossary',
        title: g.germanTerm ? `${g.term} (${g.germanTerm})` : g.term,
        snippet: g.definition,
        sourceTag: g.sourceTag,
        routeHash: '#/glossary',
      });
    }
  }

  for (const f of formulas) {
    if (
      f.name.toLowerCase().includes(q) ||
      f.expression.toLowerCase().includes(q) ||
      f.examTakeaway.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `formula:${f.id}`,
        category: 'Formula',
        title: `${f.name}: ${f.expression}`,
        snippet: f.examTakeaway,
        sourceTag: f.sourceTag,
        routeHash: '#/formulas',
      });
    }
  }

  return hits.slice(0, 60);
}
