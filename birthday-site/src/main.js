/* App entry point.
   - main.css brings in Tailwind v4 + the original styles.css.
   - app.js is the unchanged vanilla application logic (IIFE-free,
     side-effect driven), imported so Vite bundles it. */
import './main.css';
import '../app.js';
