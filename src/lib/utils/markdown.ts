/**
 * Lightweight markdown-to-HTML converter for blog posts: headings, bold, italic,
 * links, blockquotes, unordered/ordered lists, inline code and fenced code blocks.
 * Code blocks are extracted first so their content is never touched by the other rules.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderMarkdown(markdown: string): string {
  if (!markdown) return '';

  // 1. Pull fenced code blocks out and replace them with placeholders.
  const blocks: string[] = [];
  let src = markdown.replace(/```[a-zA-Z0-9]*\n([\s\S]*?)\n?```/g, (_m, code: string) => {
    blocks.push(
      `<pre class="bg-slate-950 text-slate-100 p-4 rounded-xl font-mono text-sm overflow-x-auto my-6 border border-slate-800"><code>${esc(code)}</code></pre>`
    );
    return `\n@@CODE${blocks.length - 1}@@\n`;
  });

  const inline = (text: string) =>
    text
      .replace(/`([^`]+)`/g, '<code class="bg-slate-100 dark:bg-slate-800 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded font-mono text-sm">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-slate-900 dark:text-white">$1</strong>')
      .replace(/(^|[^*])\*(?!\s)([^*]+?)\*(?!\*)/g, '$1<em class="italic">$2</em>')
      .replace(
        /\[([^\]]+)\]\(([^)\s]+)\)/g,
        '<a href="$2" class="text-purple-600 dark:text-purple-400 underline underline-offset-2 hover:text-purple-800">$1</a>'
      );

  const out: string[] = [];
  let list: 'ul' | 'ol' | null = null;
  const closeList = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };

  for (const raw of src.split('\n')) {
    const line = raw.trim();
    const code = line.match(/^@@CODE(\d+)@@$/);
    const ul = line.match(/^[-*] (.*)$/);
    const ol = line.match(/^\d+[.)] (.*)$/);

    if (ul || ol) {
      const kind = ul ? 'ul' : 'ol';
      if (list !== kind) {
        closeList();
        out.push(
          kind === 'ul'
            ? '<ul class="list-disc list-inside my-4 space-y-2 text-slate-700 dark:text-slate-300">'
            : '<ol class="list-decimal list-inside my-4 space-y-2 text-slate-700 dark:text-slate-300">'
        );
        list = kind;
      }
      out.push(`<li class="ml-4">${inline((ul || ol)![1])}</li>`);
      continue;
    }
    closeList();

    if (!line) continue;
    if (code) {
      out.push(blocks[Number(code[1])]);
      continue;
    }
    const h = line.match(/^(#{1,3}) (.*)$/);
    if (h) {
      const lvl = h[1].length;
      const cls =
        lvl === 1
          ? 'text-3xl font-extrabold mt-10 mb-5 text-slate-900 dark:text-white'
          : lvl === 2
            ? 'text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white'
            : 'text-xl font-bold mt-6 mb-3 text-slate-800 dark:text-slate-100';
      out.push(`<h${lvl} class="${cls}">${inline(h[2])}</h${lvl}>`);
      continue;
    }
    if (line.startsWith('> ')) {
      out.push(
        `<blockquote class="border-l-4 border-purple-500 pl-4 py-2 my-4 italic text-slate-700 dark:text-slate-300 bg-purple-500/5 dark:bg-purple-500/10 rounded-r-lg">${inline(line.slice(2))}</blockquote>`
      );
      continue;
    }
    out.push(`<p class="my-4 leading-relaxed text-slate-700 dark:text-slate-300 text-base sm:text-lg">${inline(line)}</p>`);
  }
  closeList();
  return out.join('\n');
}
