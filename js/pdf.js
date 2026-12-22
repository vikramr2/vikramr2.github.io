// The résumé page's PDF viewer. PDF.js draws each page onto the site, in
// place of the browser's own viewer, which adds a sidebar on desktop and
// shows nothing (or only the first page) on phones. PDF.js comes from a CDN
// the first time a PDF is shown. Its legacy build also runs on older phones.

const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';

let pdfjsLoad;
function loadPDFJS() {
    pdfjsLoad ??= import(PDFJS + 'pdf.min.mjs').then(lib => {
        lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs';
        return lib;
    });
    return pdfjsLoad;
}

// The viewer's HTML: an empty holder that showPDF fills in
export function renderPDFViewer(pdfUrl) {
    return `<div class="pdf-viewer" data-pdf="${pdfUrl}"><p class="pdf-status">Loading…</p></div>`;
}

// Draw the PDF named by the holder's data-pdf, one page under another, full
// width. Pages are redrawn when the holder changes width, so they stay sharp.
export async function showPDF(holder) {
    const url = holder.dataset.pdf;
    try {
        const lib = await loadPDFJS();
        const pdf = await lib.getDocument(url).promise;
        const pages = await Promise.all(Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1)));
        if (!holder.isConnected) return;

        holder.innerHTML = '';
        const frames = await Promise.all(pages.map(async (page, i) => {
            const frame = document.createElement('div');
            frame.className = 'pdf-page';
            const [x0, y0, x1, y1] = page.view;
            frame.style.aspectRatio = `${x1 - x0} / ${y1 - y0}`;
            addLinks(frame, page, await page.getAnnotations());
            holder.appendChild(frame);
            return frame;
        }));

        let drawnWidth = 0;
        const drawAll = () => {
            const width = holder.clientWidth;
            if (!width || Math.abs(width - drawnWidth) < 2) return;
            drawnWidth = width;
            pages.forEach((page, i) => drawPage(page, frames[i], width));
        };
        drawAll();

        let resizeTimer;
        const observer = new ResizeObserver(() => {
            if (!holder.isConnected) {
                observer.disconnect();
                return;
            }
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(drawAll, 150);
        });
        observer.observe(holder);
    } catch (error) {
        console.error(`Couldn't show ${url}:`, error);
        if (holder.isConnected) {
            holder.innerHTML = `<p class="pdf-status">Couldn't display the PDF here. <a href="${url}" target="_blank" rel="noopener">Open it in a new tab</a>.</p>`;
        }
    }
}

// Draw a page at the given width (CSS pixels) into a fresh canvas, and swap
// it in when it's done, so a redraw never shows a blank page
async function drawPage(page, frame, width) {
    const scale = width / page.getViewport({ scale: 1 }).width;
    // Sharp on high-density screens, within a sane canvas size
    const density = Math.min(window.devicePixelRatio || 1, 3, 2600 / width);
    const viewport = page.getViewport({ scale: scale * density });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    try {
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    } catch (error) {
        console.error('PDF page draw failed:', error);
        return;
    }
    frame.querySelector('canvas')?.remove();
    frame.prepend(canvas);
}

// Clickable areas over the page for the PDF's web and email links, placed in
// percentages of the page so they need no update on resize
function addLinks(frame, page, annotations) {
    const [x0, y0, x1, y1] = page.view;
    const w = x1 - x0;
    const h = y1 - y0;
    annotations
        .filter(a => a.subtype === 'Link' && a.url)
        .forEach(a => {
            const [left, bottom, right, top] = [
                Math.min(a.rect[0], a.rect[2]), Math.min(a.rect[1], a.rect[3]),
                Math.max(a.rect[0], a.rect[2]), Math.max(a.rect[1], a.rect[3])
            ];
            const link = document.createElement('a');
            link.className = 'pdf-link';
            link.href = a.url;
            if (!a.url.startsWith('mailto:')) {
                link.target = '_blank';
                link.rel = 'noopener';
            }
            link.setAttribute('aria-label', a.url.replace(/^mailto:/, ''));
            link.style.left = `${(left - x0) / w * 100}%`;
            link.style.top = `${(y1 - top) / h * 100}%`;
            link.style.width = `${(right - left) / w * 100}%`;
            link.style.height = `${(top - bottom) / h * 100}%`;
            frame.appendChild(link);
        });
}
