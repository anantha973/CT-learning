import { Fragment, useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

/**
 * Deterministic locally bundled KaTeX math renderer (zero external CDN links).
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
        className={`overflow-x-auto py-1 text-slate-900 dark:text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders structured study prose with inline LaTeX ($...$), strong emphasis (**...**),
 * and inline code (`...`) without relying on raw HTML injection.
 */
export function RichText({ text, className }: RichTextProps) {
  const tokens = useMemo(() => {
    const pattern = /(\$[^$\n]+\$|\*\*[^*]+\*\*|`[^`]+`)/g;
    return text.split(pattern).filter((part) => part.length > 0);
  }, [text]);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
          return (
            <MathFormula
              key={idx}
              latex={token.slice(1, -1)}
              displayMode={false}
            />
          );
        }
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          return (
            <strong
              key={idx}
              className="font-semibold text-slate-900 dark:text-slate-100"
            >
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.9em] px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {token.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{token}</Fragment>;
      })}
    </span>
  );
}
