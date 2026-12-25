// Turning content/<section>.json into HTML: paragraphs (with KaTeX math),
// the PDF viewer, and the research-interests tab widget.

import { state } from './state.js';
import { parseFrontmatter, markdownToHTML, loadIncludes } from './markdown.js';

// Function to process LaTeX equations in text
function processLatex(text) {
    // Process display math ($$...$$) first to avoid conflicts with inline math
    text = text.replace(/\$\$(.*?)\$\$/g, (match, equation) => {
        try {
            return katex.renderToString(equation.trim(), {
                displayMode: true,
                throwOnError: false
            });
        } catch (e) {
            console.error('KaTeX error:', e);
            return match; // Return original if there's an error
        }
    });

    // Process inline math ($...$)
    text = text.replace(/\$(.*?)\$/g, (match, equation) => {
        try {
            return katex.renderToString(equation.trim(), {
                displayMode: false,
                throwOnError: false
            });
        } catch (e) {
            console.error('KaTeX error:', e);
            return match; // Return original if there's an error
        }
    });

    return text;
}

// Build the research interest tab widget HTML
// Each text is a string, or a list of strings for several paragraphs
function buildResearchTabWidget(shortText, longText) {
    const active = tab => (tab === 'short' ? ' active' : '');
    const paragraphs = text => [].concat(text).map(t => `<p class="card-text">${t}</p>`).join('');
    return `<div class="research-tabs">
        <div class="research-tab-buttons">
            <button class="research-tab-btn${active('short')}" data-tab="short">Short</button>
            <button class="research-tab-btn${active('long')}" data-tab="long">Long</button>
        </div>
        <div class="research-tab-content">
            <div class="research-tab-panel${active('short')}" data-panel="short">
                ${paragraphs(shortText)}
            </div>
            <div class="research-tab-panel${active('long')}" data-panel="long">
                ${paragraphs(longText)}
            </div>
        </div>
    </div>`;
}

// Wire up research tab click handlers after about section renders
export function initResearchTabs(container) {
    container.querySelectorAll('.research-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            const widget = btn.closest('.research-tabs');
            widget.querySelectorAll('.research-tab-btn').forEach(b => b.classList.remove('active'));
            widget.querySelectorAll('.research-tab-panel').forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            widget.querySelector(`.research-tab-panel[data-panel="${tab}"]`).classList.add('active');
        });
    });
}

// Function to convert paragraphs array to HTML
export function paragraphsToHTML(paragraphs) {
    const result = [];
    let i = 0;

    while (i < paragraphs.length) {
        const p = paragraphs[i];

        // Check if this is the start of a code block
        if (p === '```') {
            // Collect all lines until we find the closing ```
            const codeLines = [];
            i++; // Move past the opening ```

            while (i < paragraphs.length && paragraphs[i] !== '```') {
                codeLines.push(paragraphs[i]);
                i++;
            }

            // Add the code block HTML
            const codeContent = codeLines.join('\n');
            result.push(`<pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;"><code>${codeContent}</code></pre>`);

            i++; // Move past the closing ```
            continue;
        }

        // If it's an array, treat it as a bulleted list
        if (Array.isArray(p)) {
            const listItems = p.map(item => `<li class="card-text">${processLatex(item)}</li>`).join('\n                        ');
            result.push(`<ul style="list-style-type: disc; padding-left: 20px;">\n                        ${listItems}\n                    </ul>`);
        }
        // If paragraph contains HTML tags already (like <b>, <a>, <ul>, <img>, etc.), use as is
        else if (p.includes('<') && p.includes('>')) {
            result.push(processLatex(p));
        }
        // Otherwise, wrap in <p> tag
        else {
            result.push(`<p class="card-text">${processLatex(p)}</p>`);
        }

        i++;
    }

    return result.join('\n                    ');
}

// Where the research-interests tab widget goes in a card's paragraphs
const RESEARCH_TABS_MARKER = '[[research-tabs]]';

// A card's body HTML: its paragraphs, with the research-interests tab widget in place of the
// "[[research-tabs]]" line when the card has research_short/research_long
function buildCardBody(card, paragraphs) {
    if (!paragraphs) {
        return '';
    }
    if (card.research_short && card.research_long) {
        const tabWidget = buildResearchTabWidget(card.research_short, card.research_long);
        return paragraphsToHTML(paragraphs.map(p => (p === RESEARCH_TABS_MARKER ? tabWidget : p)));
    }
    return paragraphsToHTML(paragraphs);
}

// Function to load JSON content for a section
async function loadSectionContent(section) {
    try {
        const response = await fetch(`content/${section}.json`, {
            cache: 'no-store'
        });
        const data = await response.json();

        // Transform the JSON data into the format expected by the existing code
        return {
            cards: data.cards.map(card => {
                const body = buildCardBody(card, card.paragraphs);

                return {
                    index: card.index,
                    image: card.image,
                    imageAlt: card.imageAlt,
                    imageWidth: card.imageWidth,
                    imageHeight: card.imageHeight,
                    imageScale: card.imageScale,
                    header: card.header,
                    pdfUrl: card.pdfUrl,
                    interests: card.interests || [],
                    body: body,
                    paragraphs: card.paragraphs // Preserve original paragraphs for metadata extraction
                };
            }),
            // Emoji and color for each interest tag, e.g. { "Network Science": { "emoji": "🕸️", "color": "#2DD4BF" } }
            interests: data.interests || {}
        };
    } catch (error) {
        console.error(`Error loading content for ${section}:`, error);
        return { cards: [] };
    }
}

// Sections written as markdown files: content/<section>/index.json lists the
// entries' file names (without .md) in display order, and each entry is
// content/<section>/<slug>.md. The index can also hold the section's tag table.
const MARKDOWN_SECTIONS = ['research', 'projects', 'journal'];

async function loadMarkdownSection(section) {
    try {
        const response = await fetch(`content/${section}/index.json`, { cache: 'no-store' });
        const index = await response.json();

        const cards = await Promise.all(index.entries.map(async slug => {
            try {
                const entry = await fetch(`content/${section}/${slug}.md`, { cache: 'no-store' });
                if (!entry.ok) throw new Error(`HTTP ${entry.status}`);
                const { meta, body } = parseFrontmatter(await entry.text());
                const includes = await loadIncludes(body, `content/${section}/`);
                return {
                    index: slug,
                    header: meta.title,
                    date: meta.date,
                    image: meta.image,
                    imageAlt: meta.imageAlt,
                    interests: [].concat(meta.interests || []),
                    venue: [].concat(meta.venue || []),
                    body: markdownToHTML(body, includes)
                };
            } catch (error) {
                console.warn(`Skipping ${section}/${slug}.md:`, error);
                return null;
            }
        }));

        return { cards: cards.filter(Boolean), interests: index.interests || {} };
    } catch (error) {
        console.error(`Error loading content for ${section}:`, error);
        return { cards: [], interests: {} };
    }
}

// Each section's load, started once and shared by everyone who waits for it
const sectionLoads = {};

// Load a section into state.contentData. The promise resolves when it's there.
// (Failed loads give empty content, so it never rejects.)
export function loadContent(section) {
    sectionLoads[section] ??= (MARKDOWN_SECTIONS.includes(section) ? loadMarkdownSection(section) : loadSectionContent(section))
        .then(data => { state.contentData[section] = data; });
    return sectionLoads[section];
}

// Start loading every section, all at the same time
export function loadAllContent() {
    ['about', 'research', 'projects', 'experience', 'journal'].forEach(loadContent);
}

// Keep each hover card (.info-hover-card) inside the content card it's in:
// cards are centered over their word, so a word near the edge would push its
// card past it. Before a card shows, this measures it and sets --shift to
// slide it back in (css/content.css).
export function initHoverCards() {
    const MARGIN = 8;
    document.addEventListener('mouseover', event => {
        const hover = event.target.closest?.('.info-hover');
        const card = hover?.querySelector('.info-hover-card');
        if (!card || hover.contains(event.relatedTarget)) return;

        card.style.setProperty('--shift', '0px');
        const bounds = (hover.closest('.card') || document.documentElement).getBoundingClientRect();
        const rect = card.getBoundingClientRect();
        const left = Math.max(bounds.left, 0) + MARGIN;
        const right = Math.min(bounds.right, window.innerWidth) - MARGIN;
        let shift = 0;
        if (rect.right > right) shift = right - rect.right;
        if (rect.left + shift < left) shift = left - rect.left;
        card.style.setProperty('--shift', `${shift}px`);
    });
}
