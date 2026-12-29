/* ============================================================================
   KINCOOKS  |  HELPERS
   Shortcuts used everywhere: finding elements, escaping text, and saving to the browser.
   ============================================================================
   In this file:
     APP         The app’s public address, used in share links.
     $, $$       $ finds one element. $$ finds all of them.
     esc         Makes text safe to put on the page. Use it for anything a person typed.
     load, save  Read and write small settings in this browser.
     onSave      What to do after a save. Accounts use it to keep a copy.
   ============================================================================ */

/* This page’s own address, used in share links. */
const APP = location.href.split('#')[0];

/* $ finds one element. $$ finds all of them. */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Makes text safe to put on the page. Use it for anything a person typed. */
const esc = v =>
  String(v ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

/* What to do after a save. Set in 29-accounts.js. */
let onSave = () => {};

/* Read and write small settings in this browser. */
const load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem('ws-' + k)) ?? d;
    } catch {
      return d;
    }
  },
  save = (k, v) => {
    try {
      localStorage.setItem('ws-' + k, JSON.stringify(v));
    } catch {}
    onSave(k);
  };
