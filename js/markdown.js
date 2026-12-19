// Markdown entries (content/<section>/<slug>.md): a small frontmatter block
// followed by markdown. Only what the site needs is supported.

import { marked } from 'marked';

// Frontmatter is a block of "key: value" lines between "---" lines. A value is
// text, an inline list ("[a, b]"), or a block list on the lines that follow:
//
//   venue:
//     - First venue
//     - Second venue
export function parseFrontmatter(source) {
    const match = source.replace(/\r\n?/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) return { meta: {}, body: source };

    const meta = {};
    let listKey = null;
    for (const line of match[1].split('\n')) {
        const item = line.match(/^\s+-\s+(.*)$/);
        if (item && listKey) {
            meta[listKey].push(unquote(item[1]));
            continue;
        }
        const pair = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
        if (!pair) continue;
        const [, key, value] = pair;
        if (value === '') {
            meta[key] = [];
            listKey = key;
        } else if (value.startsWith('[') && value.endsWith(']')) {
            meta[key] = value.slice(1, -1).split(',').map(v => unquote(v.trim())).filter(Boolean);
            listKey = null;
        } else {
            meta[key] = unquote(value.trim());
            listKey = null;
        }
    }
    return { meta, body: match[2] };
}

function unquote(value) {
    return /^(".*"|'.*')$/.test(value) ? value.slice(1, -1) : value;
}

// Markdown to HTML, styled like the rest of the site's content: paragraphs and
// list items get the card-text class, lists get bullets, code blocks get the
// light box. Math ($...$ inline, $$...$$ display) is set aside before markdown
// sees it, since underscores and asterisks in equations would be read as
// formatting, then rendered with KaTeX.
export function markdownToHTML(markdown) {
    const math = [];
    const stash = (expression, displayMode) => {
        math.push({ expression, displayMode });
        return `⟦math${math.length - 1}⟧`;
    };

    // Fenced code is left alone
    const source = markdown.split(/(```[\s\S]*?```)/).map((part, i) => {
        if (i % 2 === 1) return part;
        return part
            .replace(/\$\$(.*?)\$\$/g, (_, e) => stash(e, true))
            .replace(/\$(.*?)\$/g, (_, e) => stash(e, false));
    }).join('');

    const html = marked.parse(source)
        .replace(/<p>/g, '<p class="card-text">')
        .replace(/<ul>/g, '<ul style="list-style-type: disc; padding-left: 20px;">')
        .replace(/<li>/g, '<li class="card-text">')
        .replace(/<pre>/g, '<pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;">');

    return html.replace(/⟦math(\d+)⟧/g, (whole, n) => {
        const { expression, displayMode } = math[Number(n)];
        try {
            return katex.renderToString(expression.trim(), { displayMode, throwOnError: false });
        } catch (e) {
            console.error('KaTeX error:', e);
            return whole;
        }
    });
}
