import { mount, hydrate } from 'svelte'
import './app.css'
import App from './App.svelte'

const target = /** @type {HTMLElement} */ (document.getElementById('app'))

// Build produksi sudah berisi HTML dari SSR (scripts/prerender.mjs) → hydrate.
// Saat dev, target kosong → mount biasa.
const app = target.hasChildNodes() ? hydrate(App, { target }) : mount(App, { target })

export default app
