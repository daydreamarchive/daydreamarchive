// Lily artwork shared by the profile images, drawn to match the portfolio's lilies.
// Every function returns a plain SVG fragment; put LILY_DEFS inside the file's <defs> once.

export const LILY_DEFS = `
<linearGradient id="lilyP" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a32f4d"/><stop offset=".32" stop-color="#d9607d"/><stop offset=".68" stop-color="#f3b9c6"/><stop offset="1" stop-color="#fff6f4"/></linearGradient>
<linearGradient id="lilyW" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d9e2b4"/><stop offset=".3" stop-color="#fbf8ef"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
<radialGradient id="lilyT" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e4ecb8"/><stop offset=".6" stop-color="#e4ecb8" stop-opacity=".4"/><stop offset="1" stop-color="#e4ecb8" stop-opacity="0"/></radialGradient>`;

const PETAL = 'M0,0 C14,-18 32,-50 24,-88 C20,-106 9,-118 0,-126 C-9,-118 -20,-106 -24,-88 C-32,-50 -14,-18 0,0Z';
const SPECKS = [[-6, -28, 1.6, 2.4], [6, -34, 1.4, 2.2], [-3, -44, 1.3, 2], [8, -50, 1.1, 1.8], [-9, -56, 1.1, 1.7], [3, -20, 1.2, 1.8]]
  .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('');

const petal = (rot, sc, white) => white
  ? `<g transform="rotate(${rot}) scale(${sc})"><path d="${PETAL}" fill="url(#lilyW)" stroke="#e9e3d6" stroke-width="1"/><path d="M0,-6 C2,-40 1,-80 0,-120" fill="none" stroke="#d8d2b8" stroke-width="1.4"/></g>`
  : `<g transform="rotate(${rot}) scale(${sc})"><path d="${PETAL}" fill="url(#lilyP)"/><path d="M0,-6 C2,-40 1,-80 0,-120" fill="none" stroke="#8e2340" stroke-width="1.6" opacity=".5"/><g fill="#7f1f3c">${SPECKS}</g></g>`;

const HEART = `<circle r="26" fill="url(#lilyT)"/>
<g fill="none" stroke="#cdbd8e" stroke-width="1.8" stroke-linecap="round"><path d="M0,0 Q6,-30 4,-58"/><path d="M0,0 Q28,-14 50,-30"/><path d="M0,0 Q30,12 52,26"/><path d="M0,0 Q4,30 -2,58"/><path d="M0,0 Q-28,14 -50,30"/><path d="M0,0 Q-30,-12 -52,-26"/></g>
<g fill="#9a4a22"><ellipse cx="4" cy="-60" rx="3.4" ry="8" transform="rotate(10 4 -60)"/><ellipse cx="52" cy="-31" rx="3.4" ry="8" transform="rotate(62 52 -31)"/><ellipse cx="54" cy="27" rx="3.4" ry="8" transform="rotate(120 54 27)"/><ellipse cx="-2" cy="60" rx="3.4" ry="8" transform="rotate(-5 -2 60)"/><ellipse cx="-52" cy="31" rx="3.4" ry="8" transform="rotate(60 -52 31)"/><ellipse cx="-54" cy="-27" rx="3.4" ry="8" transform="rotate(118 -54 -27)"/></g>
<path d="M0,0 Q-6,-34 -10,-66" fill="none" stroke="#b6c58b" stroke-width="2.6" stroke-linecap="round"/><circle cx="-10" cy="-68" r="5" fill="#6c7d3a"/>`;

/** A six-petal lily seen face on. At s = 1 it is about 250px across. */
export const lily = (x, y, s = 1, rot = 0, white = false, cls = '') =>
  `<g${cls ? ` class="${cls}"` : ''} transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${[0, 120, 240].map((r) => petal(r, 1, white)).join('')}${[60, 180, 300].map((r) => petal(r, 0.92, white)).join('')}${HEART}</g>`;

/** A closed bud pointing up from (x, y). At s = 1 it is 90px tall. */
export const bud = (x, y, s = 1, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 C12,-12 16,-42 10,-64 C6,-78 2,-86 0,-90 C-2,-86 -6,-78 -10,-64 C-16,-42 -12,-12 0,0Z" fill="#cfdcb4"/><path d="M0,-4 C3,-30 2,-60 0,-86" stroke="#8e2340" stroke-width="1" fill="none" opacity=".35"/></g>`;

/** A leaf growing up from (x, y). At s = 1 it is 60px long. */
export const leaf = (x, y, s = 1, rot = 0) =>
  `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0,0 C-11,-18 -9,-42 0,-60 C9,-42 11,-18 0,0Z" fill="#7fa77a"/>`;

/** A loose falling petal, for drifting animations. */
export const looseP = (x, y, s = 0.12, rot = 0, cls = '') =>
  `<g${cls ? ` class="${cls}"` : ''}><path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="${PETAL}" fill="url(#lilyP)"/></g>`;
