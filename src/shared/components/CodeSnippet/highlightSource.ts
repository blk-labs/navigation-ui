import { createHighlighterCore } from 'shiki/core';
import { createOnigurumaEngine } from 'shiki/engine/oniguruma';
import tsx from 'shiki/langs/tsx.mjs';
import githubLight from 'shiki/themes/github-light.mjs';

// The homepage only displays TSX source. Keep the highlighter lazy and shared
// between code panels without bundling every Shiki language and theme.
const highlighter = createHighlighterCore({
  langs: [tsx],
  themes: [githubLight],
  engine: createOnigurumaEngine(import('shiki/wasm')),
});

export async function highlightSource(code: string, language: string, lines: Set<number>) {
  const instance = await highlighter;
  return instance.codeToHtml(code, {
    lang: language === 'tsx' ? 'tsx' : 'text',
    theme: 'github-light',
    transformers: [
      {
        pre(node) {
          delete node.properties.tabindex;
        },
        line(node, line) {
          node.properties['data-line'] = line;
          if (lines.has(line)) node.properties['data-highlighted'] = 'true';
        },
      },
    ],
  });
}
