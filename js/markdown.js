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

// An include is a line of its own holding an HTML comment that names a file,
// relative to the section's folder (content/<section>/):
//
//   <!-- include: figures/prh-flowchart.html -->
//
// An .html file is inserted as-is (markdown, math and the styling below don't
// touch it), so it can hold figures and widgets too big to write inline. An
// .md file is rendered as markdown first. Included files can include others,
// the same way and with paths relative to the same folder, so a widget's
// HTML can pull in markdown for its text.
const INCLUDE = /^[ \t]*<!--\s*include:\s*(\S+?)\s*-->[ \t]*$/gm;
const MAX_INCLUDE_DEPTH = 4;

// Fetch every file a text includes, and the files those include, as
// { path: text }. A file that can't be loaded is left out, with a console
// warning.
export async function loadIncludes(text, folder, found = {}, depth = 0) {
    if (depth > MAX_INCLUDE_DEPTH) return found;
    const paths = [...new Set([...text.matchAll(INCLUDE)].map(m => m[1]))]
        .filter(path => !(path in found));
    paths.forEach(path => { found[path] = null; });
    await Promise.all(paths.map(async path => {
        try {
            const response = await fetch(folder + path, { cache: 'no-store' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            found[path] = await response.text();
            await loadIncludes(found[path], folder, found, depth + 1);
        } catch (error) {
            console.warn(`Couldn't include ${folder}${path}:`, error);
        }
    }));
    return found;
}

// An included file as HTML, with its own includes filled in
function renderInclude(path, includes, depth) {
    const text = includes[path];
    if (text == null || depth > MAX_INCLUDE_DEPTH) return '';
    return path.endsWith('.md')
        ? markdownToHTML(text, includes, depth + 1)
        : text.replace(INCLUDE, (_, inner) => renderInclude(inner, includes, depth + 1));
}

// Markdown to HTML, styled like the rest of the site's content: paragraphs and
// list items get the card-text class, lists get bullets, code blocks get the
// light box. Math ($...$ inline, $$...$$ display) is set aside before markdown
// sees it, since underscores and asterisks in equations would be read as
// formatting, then rendered with KaTeX. Includes (loaded beforehand with
// loadIncludes) are set aside the same way and put back last.
export function markdownToHTML(markdown, includes = {}, depth = 0) {
    const math = [];
    const stash = (expression, displayMode) => {
        math.push({ expression, displayMode });
        return `⟦math${math.length - 1}⟧`;
    };
    const included = [];

    // Fenced code is left alone
    const source = markdown.split(/(```[\s\S]*?```)/).map((part, i) => {
        if (i % 2 === 1) return part;
        return part
            .replace(INCLUDE, (_, path) => {
                included.push(renderInclude(path, includes, depth));
                return `\n\n⟦include${included.length - 1}⟧\n\n`;
            })
            .replace(/\$\$(.*?)\$\$/g, (_, e) => stash(e, true))
            .replace(/\$(.*?)\$/g, (_, e) => stash(e, false));
    }).join('');

    const html = marked.parse(source)
        .replace(/<p>/g, '<p class="card-text">')
        .replace(/<ul>/g, '<ul style="list-style-type: disc; padding-left: 20px;">')
        .replace(/<li>/g, '<li class="card-text">')
        .replace(/<pre>/g, '<pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;">');

    return html
        .replace(/⟦math(\d+)⟧/g, (whole, n) => {
            const { expression, displayMode } = math[Number(n)];
            try {
                return katex.renderToString(expression.trim(), { displayMode, throwOnError: false });
            } catch (e) {
                console.error('KaTeX error:', e);
                return whole;
            }
        })
        // Each placeholder is its own paragraph; the file replaces it whole
        .replace(/(?:<p class="card-text">)?⟦include(\d+)⟧(?:<\/p>)?/g, (_, n) => included[Number(n)]);
}
