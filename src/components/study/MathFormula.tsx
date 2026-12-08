import { Fragment, useMemo, type ReactNode } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

/**
 * Deterministic locally bundled KaTeX math renderer (zero external CDN links).
 * Uses `output: 'html'` with `aria-label` so copying text from the page does not
 * duplicate visually hidden MathML strings alongside rendered HTML.
 */
export function MathFormula({
  latex,
  displayMode = false,
  className = '',
}: MathFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        output: 'html',
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      });
    } catch {
      return null;
    }
  }, [latex, displayMode]);

  if (!html) {
    return (
      <code className={`font-mono text-sm ${className}`}>{latex}</code>
    );
  }

  if (displayMode) {
    return (
      <div
        role="math"
        aria-label={latex}
        className={`overflow-x-auto py-1 text-slate-900 dark:text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      role="math"
      aria-label={latex}
      className={className || undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Finds the matching closing delimiter (`**` or `*` or `$` or `` ` ``) starting at `from`,
 * skipping over inline code (`` `...` ``), math (`$...$`), and backslash-escaped characters
 * so nested spans like `**Water (*Wasser*) = $0\text{ HU}$**` pair accurately.
 */
function findClosingDelimiter(
  text: string,
  from: number,
  delimiter: '**' | '*'
): number {
  const len = text.length;
  let i = from;

  while (i < len) {
    const ch = text[i];

    // Skip escaped punctuation
    if (ch === '\\' && i + 1 < len) {
      i += 2;
      continue;
    }

    // Skip over atomic inline code spans
    if (ch === '`') {
      const endTick = text.indexOf('`', i + 1);
      if (endTick !== -1) {
        i = endTick + 1;
        continue;
      }
    }

    // Skip over atomic inline math spans
    if (ch === '$' && text[i + 1] !== '$') {
      const endMath = findClosingDollar(text, i + 1);
      if (endMath !== -1) {
        i = endMath + 1;
        continue;
      }
    }

    if (delimiter === '**') {
      if (text.startsWith('**', i)) {
        return i;
      }
    } else {
      if (
        ch === '*' &&
        !text.startsWith('**', i) &&
        i > from &&
        !/\s/.test(text[i - 1])
      ) {
        return i;
      }
    }

    i += 1;
  }

  return -1;
}

function findClosingDollar(text: string, from: number): number {
  let i = from;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '\n') return -1;
    if (ch === '\\' && i + 1 < text.length) {
      i += 2;
      continue;
    }
    if (ch === '$') {
      return i;
    }
    i += 1;
  }
  return -1;
}

function parseRichTextNodes(text: string, keyPrefix = 'rt'): ReactNode[] {
  const nodes: ReactNode[] = [];
  let buffer = '';
  let i = 0;
  let keyCounter = 0;

  const flushBuffer = () => {
    if (buffer.length > 0) {
      nodes.push(<Fragment key={`${keyPrefix}-t-${keyCounter++}`}>{buffer}</Fragment>);
      buffer = '';
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // Escaped markdown/math punctuation: \$, \*, \`
    if (
      ch === '\\' &&
      i + 1 < text.length &&
      (text[i + 1] === '$' || text[i + 1] === '*' || text[i + 1] === '`')
    ) {
      buffer += text[i + 1];
      i += 2;
      continue;
    }

    // Display math $$...$$ inside prose
    if (text.startsWith('$$', i)) {
      const endDisplay = text.indexOf('$$', i + 2);
      if (endDisplay !== -1 && endDisplay > i + 2) {
        flushBuffer();
        const latex = text.slice(i + 2, endDisplay);
        nodes.push(
          <MathFormula
            key={`${keyPrefix}-dm-${keyCounter++}`}
            latex={latex}
            displayMode
          />
        );
        i = endDisplay + 2;
        continue;
      }
    }

    // Inline math $...$
    if (ch === '$') {
      const endMath = findClosingDollar(text, i + 1);
      if (endMath !== -1 && endMath > i + 1) {
        flushBuffer();
        const latex = text.slice(i + 1, endMath);
        nodes.push(
          <MathFormula
            key={`${keyPrefix}-m-${keyCounter++}`}
            latex={latex}
            displayMode={false}
          />
        );
        i = endMath + 1;
        continue;
      }
    }

    // Inline code `...`
    if (ch === '`') {
      const endTick = text.indexOf('`', i + 1);
      if (endTick !== -1 && endTick > i + 1) {
        flushBuffer();
        const codeText = text.slice(i + 1, endTick);
        nodes.push(
          <code
            key={`${keyPrefix}-c-${keyCounter++}`}
            className="font-mono text-[0.9em] px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
            {codeText}
          </code>
        );
        i = endTick + 1;
        continue;
      }
    }

    // Strong emphasis **...** (recursively parses inner math, italics, and code)
    if (text.startsWith('**', i)) {
      const endBold = findClosingDelimiter(text, i + 2, '**');
      if (endBold !== -1 && endBold > i + 2) {
        flushBuffer();
        const inner = text.slice(i + 2, endBold);
        nodes.push(
          <strong
            key={`${keyPrefix}-b-${keyCounter++}`}
            className="font-semibold text-slate-900 dark:text-slate-100"
          >
            {parseRichTextNodes(inner, `${keyPrefix}-b${keyCounter}`)}
          </strong>
        );
        i = endBold + 2;
        continue;
      }
    }

    // Emphasis *...* (only when not whitespace-padded, e.g. preserves "f * g")
    if (ch === '*' && i + 1 < text.length && !/\s/.test(text[i + 1])) {
      const endItalic = findClosingDelimiter(text, i + 1, '*');
      if (endItalic !== -1 && endItalic > i + 1) {
        flushBuffer();
        const inner = text.slice(i + 1, endItalic);
        nodes.push(
          <em
            key={`${keyPrefix}-em-${keyCounter++}`}
            className="italic"
          >
            {parseRichTextNodes(inner, `${keyPrefix}-em${keyCounter}`)}
          </em>
        );
        i = endItalic + 1;
        continue;
      }
    }

    buffer += ch;
    i += 1;
  }

  flushBuffer();
  return nodes;
}

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders structured study prose with inline/display LaTeX ($...$, $$...$$),
 * nested bold (**...**), italics (*...*), and inline code (`...`)
 * without relying on raw HTML injection.
 */
export function RichText({ text, className }: RichTextProps) {
  const nodes = useMemo(() => parseRichTextNodes(text), [text]);

  return <span className={className}>{nodes}</span>;
}
