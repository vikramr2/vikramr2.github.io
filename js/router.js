// Which section is shown: loading sections and entries into the page, hash
// routing, and navigating by nav links, dots, arrow keys, the side arrows and
// swipes. The background (background.js) follows along via 'sectionchange'.

import { state, reducedMotion } from './state.js';
import { initResearchTabs, loadContent } from './content.js';
import { LIST_SECTIONS, renderCard, renderDocumentPage, renderEntryList, renderEntryDetail, findEntryIndex } from './render.js';
import { getCurrentDefaultTitle, showNavigationHint } from './title.js';
import { showPDF } from './pdf.js';

// Lets the background (background.js) react, e.g. by moving its camera
function announceSection(section) {
    window.dispatchEvent(new CustomEvent('sectionchange', { detail: { section } }));
}

// Counts navigations, so a section that finishes loading after the visitor has
// moved on isn't shown
let navigationCount = 0;

// Call show() once the section's content has loaded: immediately if it already
// has, otherwise the column stays empty until it does
function showWhenLoaded(section, container, show) {
    const navigation = ++navigationCount;
    if (state.contentData[section]) {
        show();
        return;
    }
    container.innerHTML = '';
    loadContent(section).then(() => {
        if (navigation === navigationCount) show();
    });
}

// The page's entrance (the logo moving to the corner, the title and content
// fading in) is held by the 'loading' class until there is content to show
let entranceStarted = false;

function startEntrance() {
    if (entranceStarted) return;
    entranceStarted = true;
    document.documentElement.classList.remove('loading');
    showNavigationHint();
}

// Show a section. slug opens one of its entries or documents directly.
export function loadSection(section, skipAnimation = false, updateHash = true, slug) {
    state.currentSection = section;

    const container = document.querySelector('.card-container-home');

    // Update the URL hash
    if (updateHash) {
        window.history.replaceState(null, null, `#${section}`);
    }

    // Update the title to the section's default text
    const titleElement = document.getElementById('title');
    if (titleElement) {
        titleElement.innerHTML = getCurrentDefaultTitle();
    }

    // Update active navigation link
    document.querySelectorAll('.nav-link-typewriter').forEach(link => {
        link.classList.remove('nav-link-active');
    });
    const activeLink = document.getElementById(section);
    if (activeLink) {
        activeLink.classList.add('nav-link-active');
    }

    // Update active dot for mobile navigation
    document.querySelectorAll('.nav-dot').forEach(dot => {
        dot.classList.remove('active');
    });
    const activeDot = document.querySelector(`.nav-dot[data-section="${section}"]`);
    if (activeDot) {
        activeDot.classList.add('active');
    }

    announceSection(section);

    showWhenLoaded(section, container, () => {
        if (LIST_SECTIONS[section]) {
            // Research, software and journal start as a list of entries
            if (slug !== undefined && findEntryIndex(section, slug) !== -1) {
                loadEntryDetail(section, slug, false, container, false);
            } else {
                loadEntryList(section, false);
            }
        } else if (section === 'experience') {
            loadDocument(slug);
        } else {
            // Render all cards stacked vertically
            container.innerHTML = state.contentData[section].cards.map(card => renderCard(card, section === 'about')).join('');
        }

        // Wire up research tab widget if present
        if (section === 'about') {
            initResearchTabs(container);
        }

        // Only trigger fade-in animation if not initial load (CSS handles initial load)
        if (!skipAnimation) {
            fadeInContent(container);
        }

        startEntrance();
    });
}

// Fading the content column. This uses the Web Animations API because the
// column's CSS entrance animation (fill-mode forwards) pins its opacity, so
// opacity styles and transitions have no effect on it; script animations
// take precedence over CSS ones.
function fadeInContent(container) {
    if (reducedMotion.matches || !container.animate) return;
    container.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
}

// Fade the column out, run update() to swap its content, then fade it back in
function fadeSwapContent(container, update) {
    if (reducedMotion.matches || !container.animate) {
        update();
        return;
    }
    const fadeOut = container.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' });
    fadeOut.finished.then(() => {
        update();
        fadeOut.cancel();
        fadeInContent(container);
    });
}

// Section order for arrow key navigation
// const sectionOrder = ['about', 'research', 'projects', 'experience', 'journal'];
const sectionOrder = ['about', 'research', 'experience', 'journal'];

// Navigate to next/previous section
function navigateSection(direction) {
    const order = sectionOrder;
    const currentIndex = order.indexOf(state.currentSection);
    let newIndex = currentIndex + direction;

    // Wrap around
    if (newIndex < 0) newIndex = order.length - 1;
    if (newIndex >= order.length) newIndex = 0;

    loadSection(order[newIndex]);
}

// Show one of the CV page's documents (the résumé by default), addressed as
// #experience/<slug>
function loadDocument(slug) {
    const container = document.querySelector('.card-container-home');
    container.innerHTML = renderDocumentPage(slug);
    container.querySelectorAll('.pdf-viewer').forEach(showPDF);

    container.querySelectorAll('.doc-switch-button').forEach(button => {
        button.addEventListener('click', () => {
            const chosen = button.dataset.doc;
            window.history.replaceState(null, null, `#experience/${chosen}`);
            loadDocument(chosen);
            container.querySelector(`.doc-switch-button[data-doc="${chosen}"]`).focus({ preventScroll: true });
        });
    });
}

// Load a section's list view into container (by default the main column)
export function loadEntryList(section, updateHash = true, container = document.querySelector('.card-container-home')) {
    container.innerHTML = renderEntryList(section);

    // Update the URL hash
    if (updateHash) {
        window.history.replaceState(null, null, `#${section}`);
    }

    // Add click handlers to list items
    container.querySelectorAll('.entry-list-item').forEach(item => {
        item.addEventListener('click', () => {
            const slug = item.getAttribute('data-index');
            loadEntryDetail(section, slug, true, container);
        });
    });

    // Filter by interest; clicking the active interest again clears it.
    // Hidden for now along with the filter bar (see renderEntryList).
    // container.querySelectorAll('.interest-filter-button').forEach(button => {
    //     button.addEventListener('click', () => {
    //         const interest = button.dataset.interest || null;
    //         activeInterest[section] = activeInterest[section] === interest ? null : interest;
    //         applyInterestFilter(section, container);
    //     });
    // });
    // applyInterestFilter(section, container);
}

// Load an entry's detail view into container (by default the main column).
// With animate, the old content fades out and the entry fades in; startup
// and hash routing pass false, since the page's entrance animation covers it.
export function loadEntryDetail(section, slug, updateHash = true, container = document.querySelector('.card-container-home'), animate = true) {

    // Update the URL hash
    if (updateHash) {
        window.history.replaceState(null, null, `#${section}/${slug}`);
    }

    const showEntry = () => {
        container.innerHTML = renderEntryDetail(section, slug);
        container.scrollTop = 0;

        // Add click handler to back button
        const backButton = container.querySelector('.entry-back-button');
        if (backButton) {
            backButton.addEventListener('click', () => {
                fadeSwapContent(container, () => loadEntryList(section, true, container));
            });
        }
    };

    if (animate) {
        fadeSwapContent(container, showEntry);
    } else {
        showEntry();
    }
}

// Function to replay initial animations
function replayInitialAnimations() {
    const logo = document.querySelector('.telugu-logo');
    const logoChar = document.querySelector('.telugu-char');
    const title = document.getElementById('title');
    const cardContainer = document.querySelector('.card-container-home');

    // Remove animations
    logo.style.animation = 'none';
    logoChar.style.animation = 'none';
    if (title) title.style.animation = 'none';
    cardContainer.style.animation = 'none';

    // Force reflow
    void logo.offsetWidth;
    void logoChar.offsetWidth;
    if (title) void title.offsetWidth;
    void cardContainer.offsetWidth;

    // Re-apply animations
    logo.style.animation = 'moveToCorner 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
    logoChar.style.animation = 'drawOnStartup 2s ease-in-out forwards';
    if (title) {
        title.style.opacity = '0';
        title.style.animation = 'fadeIn 1s 0.75s forwards';
    }
    cardContainer.style.opacity = '0';
    cardContainer.style.animation = 'fadeIn 1s ease-in-out 0.75s forwards';

    // Clear inline styles after animations complete so CSS hover works again
    const clearInlineStyles = () => {
        logo.style.animation = '';
        logoChar.style.animation = '';
    };

    // Listen for the logo animation to end (longest animation is 2s for logoChar)
    logoChar.addEventListener('animationend', clearInlineStyles, { once: true });
}

// Wire up navigation and show the section in the URL
export function initNavigation() {
    const navLinks = {
        'about': document.getElementById('about'),
        'research': document.getElementById('research'),
        'projects': document.getElementById('projects'),
        'experience': document.getElementById('experience'),
        'journal': document.getElementById('journal')
    };

    Object.keys(navLinks).forEach(section => {
        const link = navLinks[section];
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                loadSection(section);
            });
        }
    });

    // Add click handlers to dot navigation
    document.querySelectorAll('.nav-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const section = dot.getAttribute('data-section');
            if (section) {
                loadSection(section);
            }
        });
    });

    // Add arrow key navigation
    document.addEventListener('keydown', (e) => {
        // Ignore if user is typing in an input field
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }

        // Always handle arrow keys for section navigation, even over PDF
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            navigateSection(1); // Next section
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            navigateSection(-1); // Previous section
        }
    });

    // Add click handlers to navigation arrows
    const navArrowLeft = document.getElementById('nav-arrow-left');
    const navArrowRight = document.getElementById('nav-arrow-right');

    if (navArrowLeft) {
        navArrowLeft.addEventListener('click', () => navigateSection(-1));
    }

    if (navArrowRight) {
        navArrowRight.addEventListener('click', () => navigateSection(1));
    }

    // Add touch/swipe navigation for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    const minSwipeDistance = 50; // Minimum distance for a swipe to register

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        // Check if horizontal swipe is more significant than vertical
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // Only register if swipe is long enough
            if (Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    // Swipe right - go to previous section
                    navigateSection(-1);
                } else {
                    // Swipe left - go to next section
                    navigateSection(1);
                }
            }
        }
    }

    // Add click handler to logo
    const logo = document.querySelector('.telugu-logo');
    if (logo) {
        logo.addEventListener('click', () => {
            // Replay animations
            replayInitialAnimations();

            // Load about section after a short delay to ensure animation starts
            setTimeout(() => {
                loadSection('about', true, true);
            }, 50);
        });
    }

    // Function to load section from hash
    function loadFromHash() {
        const hash = window.location.hash.substring(1); // Remove the '#'

        if (hash) {
            // An entry's detail view, e.g. journal/grain-of-rice-black-hole or research/knight
            const [section, slug] = hash.split('/');

            if (slug !== undefined && (LIST_SECTIONS[section] || section === 'experience')) {
                loadSection(section, true, false, slug);
            } else if (sectionOrder.includes(hash)) {
                // Load the section from the hash
                loadSection(hash, true, false);
            } else {
                // Invalid hash, load about
                loadSection('about', true);
            }
        } else {
            // No hash, load about section
            loadSection('about', true);
        }
    }

    // Listen for hash changes (back/forward navigation)
    window.addEventListener('hashchange', () => {
        loadFromHash();
    });

    // Load initial section from hash
    loadFromHash();
}
