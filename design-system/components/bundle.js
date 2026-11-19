/* @ds-bundle: {"format":4,"namespace":"Trihaka","components":[{"name":"Button"},{"name":"Tag"},{"name":"Headline"},{"name":"FeatureList"},{"name":"Segmented"},{"name":"Showcase"},{"name":"ProductGrid"},{"name":"Stat"},{"name":"Quote"},{"name":"FAQ"},{"name":"CTABand"},{"name":"TextField"},{"name":"Navbar"},{"name":"Footer"},{"name":"Icon"},{"name":"IconTile"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function omit(o, keys) { var r = {}; for (var k in o) if (keys.indexOf(k) < 0) r[k] = o[k]; return r; }

  /* Lucide (lucide-static 1.75.0, ISC), stroke 1.5. Names match assets/Icons/<name>.svg. */
  var ICONS = {"hotel": "<path d=\"M10 22v-6.57\"/> <path d=\"M12 11h.01\"/> <path d=\"M12 7h.01\"/> <path d=\"M14 15.43V22\"/> <path d=\"M15 16a5 5 0 0 0-6 0\"/> <path d=\"M16 11h.01\"/> <path d=\"M16 7h.01\"/> <path d=\"M8 11h.01\"/> <path d=\"M8 7h.01\"/> <rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/>", "store": "<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\"/> <path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\"/> <path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\"/>", "tv": "<path d=\"m17 2-5 5-5-5\"/> <rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/>", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>", "bed-double": "<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/> <path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/> <path d=\"M12 4v6\"/> <path d=\"M2 18h20\"/>", "calendar-check": "<path d=\"M8 2v3\"/> <path d=\"M16 2v3\"/> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/> <path d=\"M3 9h18\"/> <path d=\"m9 15 2 2 4-4\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/> <path d=\"M2 12h20\"/>", "layout-template": "<rect width=\"18\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/> <rect width=\"9\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/> <rect width=\"5\" height=\"7\" x=\"16\" y=\"14\" rx=\"1\"/>", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/> <rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>", "receipt": "<path d=\"M12 17V7\"/> <path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\"/> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>", "scan-barcode": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/> <path d=\"M8 7v10\"/> <path d=\"M12 7v10\"/> <path d=\"M17 7v10\"/>", "package": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/> <path d=\"M12 22V12\"/> <polyline points=\"3.29 7 12 12 20.71 7\"/> <path d=\"m7.5 4.27 9 5.15\"/>", "utensils-crossed": "<path d=\"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8\"/> <path d=\"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7\"/> <path d=\"m2.1 21.8 6.4-6.3\"/> <path d=\"m19 5-7 7\"/>", "coffee": "<path d=\"M10 2v2\"/> <path d=\"M14 2v2\"/> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/> <path d=\"M6 2v2\"/>", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"/> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"/> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"/> <path d=\"M21 21v.01\"/> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\"/> <path d=\"M3 12h.01\"/> <path d=\"M12 3h.01\"/> <path d=\"M12 16v.01\"/> <path d=\"M16 12h1\"/> <path d=\"M21 12v.01\"/> <path d=\"M12 21v-1\"/>", "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/> <path d=\"M6 14h2\"/>", "monitor-play": "<path d=\"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z\"/> <path d=\"M12 17v4\"/> <path d=\"M8 21h8\"/> <rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/>", "hospital": "<path d=\"M12 7v4\"/> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/> <path d=\"M14 9h-4\"/> <path d=\"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2\"/> <path d=\"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 16v-4\"/> <path d=\"M12 8h.01\"/>", "fingerprint": "<path d=\"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4\"/> <path d=\"M14 13.12c0 2.38 0 6.38-1 8.88\"/> <path d=\"M17.29 21.02c.12-.6.43-2.3.5-3.02\"/> <path d=\"M2 12a10 10 0 0 1 18-6\"/> <path d=\"M2 16h.01\"/> <path d=\"M21.8 16c.2-2 .131-5.354 0-6\"/> <path d=\"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2\"/> <path d=\"M8.65 22c.21-.66.45-1.32.57-2\"/> <path d=\"M9 6.8a6 6 0 0 1 9 5.2v2\"/>", "calendar-days": "<path d=\"M8 2v3\"/> <path d=\"M16 2v3\"/> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/> <path d=\"M3 9h18\"/> <path d=\"M8 13h.01\"/> <path d=\"M12 13h.01\"/> <path d=\"M16 13h.01\"/> <path d=\"M8 17h.01\"/> <path d=\"M12 17h.01\"/> <path d=\"M16 17h.01\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 6v6l4 2\"/>", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "id-card": "<path d=\"M13 19a4 4 0 00-8 0\"/> <path d=\"M16 10h2\"/> <path d=\"M16 14h2\"/> <circle cx=\"9\" cy=\"12\" r=\"3\"/> <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/> <path d=\"M18 17V9\"/> <path d=\"M13 17V5\"/> <path d=\"M8 17v-3\"/>", "code": "<path d=\"m16 18 6-6-6-6\"/> <path d=\"m8 6-6 6 6 6\"/>", "layout-dashboard": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>", "cpu": "<path d=\"M12 20v2\"/> <path d=\"M12 2v2\"/> <path d=\"M17 20v2\"/> <path d=\"M17 2v2\"/> <path d=\"M2 12h2\"/> <path d=\"M2 17h2\"/> <path d=\"M2 7h2\"/> <path d=\"M20 12h2\"/> <path d=\"M20 17h2\"/> <path d=\"M20 7h2\"/> <path d=\"M7 20v2\"/> <path d=\"M7 2v2\"/> <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/> <rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>", "pen-tool": "<path d=\"m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18\"/> <path d=\"M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z\"/> <path d=\"m3 3 6.586 6.586\"/> <circle cx=\"11\" cy=\"11\" r=\"2\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/> <path d=\"m21 3 1 11h-2\"/> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/> <path d=\"M3 4h8\"/>", "workflow": "<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/> <path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/> <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>", "sliders-horizontal": "<path d=\"M10 5H3\"/> <path d=\"M12 19H3\"/> <path d=\"M14 3v4\"/> <path d=\"M16 17v4\"/> <path d=\"M21 12h-9\"/> <path d=\"M21 19h-5\"/> <path d=\"M21 5h-7\"/> <path d=\"M8 10v4\"/> <path d=\"M8 12H3\"/>", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/> <path d=\"m9 12 2 2 4-4\"/>", "building-2": "<path d=\"M10 12h4\"/> <path d=\"M10 8h4\"/> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>", "arrow-right": "<path d=\"M5 12h14\"/> <path d=\"m12 5 7 7-7 7\"/>", "arrow-up-right": "<path d=\"M7 7h10v10\"/> <path d=\"M7 17 17 7\"/>", "external-link": "<path d=\"M15 3h6v6\"/> <path d=\"M10 14 21 3\"/> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>", "menu": "<path d=\"M4 5h16\"/> <path d=\"M4 12h16\"/> <path d=\"M4 19h16\"/>", "x": "<path d=\"M18 6 6 18\"/> <path d=\"m6 6 12 12\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "plus": "<path d=\"M5 12h14\"/> <path d=\"M12 5v14\"/>", "minus": "<path d=\"M5 12h14\"/>", "search": "<path d=\"m21 21-4.34-4.34\"/> <circle cx=\"11\" cy=\"11\" r=\"8\"/>", "phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/> <circle cx=\"12\" cy=\"10\" r=\"3\"/>", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/> <path d=\"m21.854 2.147-10.94 10.939\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "quote": "<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/> <path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/>", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>", "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5\"/> <path d=\"M12 17h.01\"/>"};

  function Icon(p) {
    var size = p.size || 20, body = ICONS[p.name];
    if (!body) return null;
    return h('svg', { className: cx('th-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: p.strokeWidth || 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : 'true', focusable: 'false', dangerouslySetInnerHTML: { __html: body } });
  }
  function IconTile(p) { return h('span', { className: cx('th-icon-tile', p.className) }, h(Icon, { name: p.name, size: 18, label: p.label })); }

  function Button(p) {
    var v = p.variant || 'primary', size = p.size || 'md';
    var rest = omit(p, ['variant', 'size', 'icon', 'arrow', 'href', 'className', 'children']);
    var cls = cx('th-btn', 'th-btn-' + v, size !== 'md' && 'th-btn-' + size, p.className);
    var kids = [p.icon ? h(Icon, { key: 'i', name: p.icon, size: 16 }) : null, p.children, p.arrow ? h(Icon, { key: 'a', name: 'arrow-right', size: 16, className: 'th-arrow' }) : null];
    return p.href ? h('a', Object.assign({ className: cls, href: p.href }, rest), kids) : h('button', Object.assign({ type: 'button', className: cls }, rest), kids);
  }

  function Tag(p) {
    var tone = p.tone || 'brand';
    return h('span', { className: cx('th-tag', tone !== 'brand' && 'th-tag-' + tone, p.className) }, p.icon ? h(Icon, { name: p.icon, size: 14 }) : null, p.children);
  }

  function Headline(p) {
    var T = p.as || 'h2';
    return h('header', { className: cx('th-hl', p.align === 'center' && 'th-hl-center', p.className) },
      p.tag ? (typeof p.tag === 'string' ? h(Tag, null, p.tag) : p.tag) : null,
      h(T, { className: cx('th-hl-title', p.size === 'display' && 'th-hl-display') }, p.lead, p.rest ? ' ' : null, p.rest ? h('span', { className: 'th-hl-rest' }, p.rest) : null),
      p.body ? h('p', { className: 'th-hl-body' }, p.body) : null,
      p.actions ? h('div', { className: 'th-hl-actions' }, p.actions) : null);
  }

  function FeatureList(p) {
    return h('ul', { className: cx('th-fl', p.className), style: { '--cols': p.columns || 3 } }, (p.items || []).map(function (it) {
      return h('li', { key: it.title, className: 'th-fl-item' }, it.icon ? h(Icon, { name: it.icon, size: 20 }) : null,
        h('p', { className: 'th-fl-text' }, h('b', null, it.title + '.'), ' ', it.text));
    }));
  }

  function Segmented(p) {
    var st = React.useState(p.defaultValue || (p.options && p.options[0] && p.options[0].value)), val = p.value != null ? p.value : st[0];
    return h('div', { className: cx('th-seg', p.className), role: 'group', 'aria-label': p.label }, (p.options || []).map(function (o) {
      return h('button', { key: o.value, type: 'button', 'aria-pressed': String(o.value === val), onClick: function () { st[1](o.value); p.onChange && p.onChange(o.value); } }, o.icon ? h(Icon, { name: o.icon, size: 14 }) : null, o.label);
    }));
  }

  function Showcase(p) {
    var views = p.views || [], st = React.useState(views[0] && views[0].value), cur = views.filter(function (v) { return v.value === st[0]; })[0] || views[0] || {};
    return h('figure', { className: cx('th-show', p.className), style: { margin: 0 } },
      h('div', { className: 'th-show-panel' },
        h('div', { className: 'th-show-shot', style: { '--ratio': p.ratio || '16 / 9' } }, cur.src ? h('img', { src: cur.src, alt: cur.alt || '' }) : h('span', { className: 'th-slot' }, cur.slot || '[TANGKAPAN LAYAR]')),
        views.length > 1 ? h(Segmented, { label: p.label || 'Pilih tampilan', options: views, value: st[0], onChange: st[1] }) : null),
      cur.caption || p.caption ? h('figcaption', { className: 'th-show-cap' }, h('b', null, (cur.title || p.title) + '.'), ' ', cur.caption || p.caption) : null);
  }

  function ProductGrid(p) {
    return h('div', { className: cx('th-pg', p.className), style: { '--cols': p.columns || 4 } }, (p.items || []).map(function (it) {
      var R = it.href ? 'a' : 'div';
      return h(R, { key: it.name, className: 'th-pg-cell', href: it.href },
        it.icon ? h(Icon, { name: it.icon, size: 20 }) : null,
        it.href ? h(Icon, { name: 'arrow-up-right', size: 16, className: 'th-pg-go' }) : null,
        h('span', { className: 'th-pg-name' }, it.name),
        it.description ? h('span', { className: 'th-pg-desc' }, it.description) : null,
        it.audience ? h('span', { className: 'th-pg-for' }, it.audience) : null);
    }));
  }

  function Stat(p) {
    if (p.items) return h('div', { className: cx('th-stats', p.className), style: { '--cols': p.items.length } }, p.items.map(function (it) { return h(Stat, { key: it.label, value: it.value, label: it.label }); }));
    return h('div', { className: cx('th-stat', p.className) }, h('span', { className: 'th-stat-value' }, p.value), h('span', { className: 'th-stat-label' }, p.label));
  }

  function Quote(p) {
    return h('figure', { className: cx('th-quote', p.className) }, h('blockquote', null, '“' + p.children + '”'),
      h('figcaption', null, h('b', null, p.name), p.role));
  }

  function FAQ(p) {
    return h('div', { className: cx('th-faq', p.className) }, (p.items || []).map(function (it, i) {
      return h('details', { key: it.q, open: p.openFirst && i === 0 }, h('summary', null, it.q, h(Icon, { name: 'plus', size: 18 })), h('p', null, it.a));
    }));
  }

  function CTABand(p) {
    return h('section', { className: cx('th-cta', p.className) }, h('div', null, h('h3', null, p.title), p.text ? h('p', null, p.text) : null), h('div', { className: 'th-row' }, p.actions));
  }

  var seq = 0;
  function TextField(p) {
    var ref = React.useRef(null); if (!ref.current) ref.current = p.id || 'th-f-' + (++seq);
    var id = ref.current, as = p.as || 'input', by = p.error ? id + '-err' : p.hint ? id + '-hint' : undefined;
    var c = { id: id, name: p.name, className: 'th-input', placeholder: p.placeholder, required: p.required, defaultValue: p.defaultValue, 'aria-invalid': p.error ? 'true' : undefined, 'aria-describedby': by };
    var ctl = as === 'textarea' ? h('textarea', c) : as === 'select' ? h('div', { className: 'th-select-wrap' }, h('select', c, (p.options || []).map(function (o) { return h('option', { key: o, value: o }, o); })), h(Icon, { name: 'chevron-down', size: 16 })) : h('input', Object.assign({ type: p.type || 'text' }, c));
    return h('div', { className: cx('th-field', p.className) },
      h('label', { className: 'th-label', htmlFor: id }, p.label, p.required ? h('span', { className: 'th-req', 'aria-hidden': 'true' }, '*') : null), ctl,
      p.error ? h('span', { id: id + '-err', className: 'th-error' }, p.error) : p.hint ? h('span', { id: id + '-hint', className: 'th-hint' }, p.hint) : null);
  }

  function Navbar(p) {
    return h('nav', { className: cx('th-nav', p.className), 'aria-label': 'Utama' },
      h('a', { className: 'th-nav-brand', href: p.homeHref || '#' }, p.logo || h('span', { className: 'th-nav-mark', 'aria-hidden': 'true' }), p.brand || 'trihaka'),
      h('ul', { className: 'th-nav-links' }, (p.links || []).map(function (l) {
        return h('li', { key: l.label }, h('a', { className: 'th-nav-link', href: l.href || '#', 'aria-current': l.current ? 'page' : undefined }, l.label, l.menu ? h(Icon, { name: 'chevron-down', size: 14 }) : null));
      })),
      h('div', { className: 'th-nav-end' }, p.actions));
  }

  function Footer(p) {
    var cols = p.columns || [];
    return h('footer', { className: cx('th-foot', p.className), style: { '--cols': cols.length } },
      h('div', { className: 'th-foot-brand' }, h('span', { className: 'th-nav-brand' }, h('span', { className: 'th-nav-mark', 'aria-hidden': 'true' }), p.brand || 'trihaka'), p.text ? h('p', null, p.text) : null),
      cols.map(function (c) { return h('nav', { key: c.title, 'aria-label': c.title }, h('h4', null, c.title), h('ul', null, c.links.map(function (l) { return h('li', { key: l }, h('a', { href: '#' }, l)); }))); }),
      h('div', { className: 'th-foot-legal' }, h('span', null, p.legal), h('span', null, p.legalLinks)));
  }

  window.Trihaka = Object.assign(window.Trihaka || {}, { Button: Button, Tag: Tag, Headline: Headline, FeatureList: FeatureList, Segmented: Segmented, Showcase: Showcase, ProductGrid: ProductGrid, Stat: Stat, Quote: Quote, FAQ: FAQ, CTABand: CTABand, TextField: TextField, Navbar: Navbar, Footer: Footer, Icon: Icon, IconTile: IconTile, iconNames: Object.keys(ICONS) });
})();
