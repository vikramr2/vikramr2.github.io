// Entry point, loaded by index.html. All sections start loading at once;
// navigation works right away, and each section shows when it's ready.
import { initSettings } from './settings.js';
import { loadAllContent, initHoverCards } from './content.js';
import { initNavigation } from './router.js';

initSettings();
initHoverCards();
loadAllContent();
initNavigation();
