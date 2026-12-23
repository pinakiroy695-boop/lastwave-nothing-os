/* ============================================================================
   NOTHING OS EDITION — thin-line icon pack
   ----------------------------------------------------------------------------
   The CSS carries the look. This script only swaps the app's glyphs for the
   thin, geometric Nothing silhouette, so the chrome matches the type and the
   hairline grid.

   Why so little: a theme script is a function body (no import/export) that runs
   once per activation. Replacing a region (player bar, Now Playing, title bar,
   side rail) throws away native behaviour — seeking, volume, window dragging,
   rail navigation and synced lyrics. Nothing here is a region replacement.

   Contract:
     · the script body returns the cleanup function at its top level;
     · every register* receives pluginId;
     · the call is feature-detected and wrapped in try/catch;
     · cleanup is idempotent and tolerates a slot the host already dropped.
   ========================================================================== */

/* 24x24, 1.5 stroke, round caps. Nothing icons are line drawings, never filled
   blocks — except where a filled dot is the mark itself. */
var nosStroke = function (body) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    body +
    "</svg>"
  );
};
var nosSolid = function (body) {
  return (
    '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" ' +
    'aria-hidden="true" focusable="false">' +
    body +
    "</svg>"
  );
};

var nosSpeaker = '<path d="M4 9.5h3L11 6.5v11l-4-3H4z"/>';
var nosRepeat =
  '<path d="M7 6h10a3 3 0 013 3v2"/><path d="M20 14v1a3 3 0 01-3 3H7"/>' +
  '<path d="M9 3.5L6.5 6 9 8.5"/><path d="M15 20.5L17.5 18 15 15.5"/>';

var NOS_ICONS = {
  /* --- transport ------------------------------------------------------- */
  play: nosSolid('<path d="M9 6.2l9.5 5.8L9 17.8z"/>'),
  pause: nosSolid('<rect x="7.5" y="6" width="3" height="12" rx="1"/><rect x="13.5" y="6" width="3" height="12" rx="1"/>'),
  prev: nosSolid('<rect x="6" y="6" width="2.2" height="12" rx="1"/><path d="M19 6.6l-8.4 5.4L19 17.4z"/>'),
  next: nosSolid('<rect x="15.8" y="6" width="2.2" height="12" rx="1"/><path d="M5 6.6l8.4 5.4L5 17.4z"/>'),
  shuffle: nosStroke('<path d="M3.5 7h3.2l9.8 10h4"/><path d="M17 14.5l3.5 2.5-3.5 2.5"/>' +
    '<path d="M3.5 17h3.2l3-3.1"/><path d="M17 4.5l3.5 2.5-3.5 2.5"/>'),
  repeat: nosStroke(nosRepeat),
  repeatOne: nosStroke(nosRepeat + '<path d="M11.2 10.2l1.2-.9v4.6"/><path d="M10.4 13.9h3"/>'),

  /* --- volume ---------------------------------------------------------- */
  volume: nosStroke(nosSpeaker + '<path d="M14.5 10.2a3.4 3.4 0 010 3.6"/>' +
    '<path d="M17 8.2a6 6 0 010 7.6"/>'),
  volumeLow: nosStroke(nosSpeaker + '<path d="M14.5 10.2a3.4 3.4 0 010 3.6"/>'),
  volumeHigh: nosStroke(nosSpeaker + '<path d="M14.5 10.2a3.4 3.4 0 010 3.6"/>' +
    '<path d="M17 8.2a6 6 0 010 7.6"/><path d="M19.2 6.4a9 9 0 010 11.2"/>'),
  volumeMute: nosStroke(nosSpeaker + '<path d="M15 10l4.5 4.5"/><path d="M19.5 10L15 14.5"/>'),

  /* --- navigation ------------------------------------------------------ */
  home: nosStroke('<path d="M3.2 11.2L12 3.8l8.8 7.4"/><path d="M5.8 9.4V20h12.4V9.4"/>' +
    '<path d="M9.8 20v-5.6h4.4V20"/>'),
  search: nosStroke('<circle cx="10.6" cy="10.6" r="6.1"/><path d="M15.2 15.2L20.5 20.5"/>'),
  library: nosStroke('<path d="M4.5 5v14"/><path d="M8.5 5v14"/><path d="M12 6.5l7.2 12"/>'),
  playlists: nosStroke('<path d="M4 7h11"/><path d="M4 12h8"/><path d="M4 17h6"/>' +
    '<circle cx="16.6" cy="16.4" r="2.6"/><path d="M19.2 16.4V8.4l2.3.9"/>'),
  stats: nosStroke('<path d="M4 20V11"/><path d="M9.3 20V5"/><path d="M14.7 20v-6.5"/><path d="M20 20V8"/>'),
  activity: nosStroke('<path d="M3.5 13h3l2.4-6.4 3.6 12 2.4-5.6h4.6"/>'),
  settings: nosStroke('<path d="M10.62 1.69h2.76l.43 3.03 2.05.85 2.46-1.83 1.94 1.94-1.83 2.46.85 2.05 3.03.43v2.76l-3.03.43-.85 2.05 1.83 2.46-1.94 1.94-2.46-1.83-2.05.85-.43 3.03h-2.76l-.43-3.03-2.05-.85-2.46 1.83-1.94-1.94 1.83-2.46-.85-2.05-3.03-.43v-2.76l3.03-.43.85-2.05-1.83-2.46 1.94-1.94 2.46 1.83 2.05-.85.43-3.03Z"/>' +
    '<circle cx="12" cy="12" r="3.1"/>'),
  compass: nosStroke('<circle cx="12" cy="12" r="8.6"/><path d="M15.2 8.8l-2 4.4-4.4 2 2-4.4z"/>'),
  clock: nosStroke('<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.2 2"/>'),

  /* --- content --------------------------------------------------------- */
  heart: nosStroke('<path d="M12 19.6l-6.6-6.3a3.9 3.9 0 015.5-5.5l1.1 1.1 1.1-1.1a3.9 3.9 0 015.5 5.5z"/>'),
  plus: nosStroke('<path d="M12 5.5v13"/><path d="M5.5 12h13"/>'),
  minus: nosStroke('<path d="M5.5 12h13"/>'),
  check: nosStroke('<path d="M5 12.5l4.4 4.4L19 7.4"/>'),
  close: nosStroke('<path d="M6 6l12 12"/><path d="M18 6L6 18"/>'),
  more: nosSolid('<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>'),
  chevronDown: nosStroke('<path d="M6.5 9.5L12 15l5.5-5.5"/>'),
  chevronUp: nosStroke('<path d="M6.5 14.5L12 9l5.5 5.5"/>'),
  chevronLeft: nosStroke('<path d="M14.5 6.5L9 12l5.5 5.5"/>'),
  chevronRight: nosStroke('<path d="M9.5 6.5L15 12l-5.5 5.5"/>'),
  arrowLeft: nosStroke('<path d="M19 12H5"/><path d="M10.5 6.5L5 12l5.5 5.5"/>'),
  arrowRight: nosStroke('<path d="M5 12h14"/><path d="M13.5 6.5L19 12l-5.5 5.5"/>'),

  /* --- actions --------------------------------------------------------- */
  queue: nosStroke('<path d="M4 7h16"/><path d="M4 12h10"/><path d="M4 17h7"/>'),
  addToQueue: nosStroke('<path d="M4 7h11"/><path d="M4 12h11"/><path d="M4 17h6"/>' +
    '<path d="M17.5 13.5v6"/><path d="M14.5 16.5h6"/>'),
  lyrics: nosStroke('<path d="M4 6.5h16"/><path d="M4 11.5h12"/><path d="M4 16.5h9"/>'),
  eq: nosStroke('<path d="M6 4.5v15"/><path d="M12 4.5v15"/><path d="M18 4.5v15"/>' +
    '<circle cx="6" cy="9" r="1.7"/><circle cx="12" cy="15" r="1.7"/><circle cx="18" cy="8" r="1.7"/>'),
  equalizer: nosStroke('<path d="M6 4.5v15"/><path d="M12 4.5v15"/><path d="M18 4.5v15"/>' +
    '<circle cx="6" cy="9" r="1.7"/><circle cx="12" cy="15" r="1.7"/><circle cx="18" cy="8" r="1.7"/>'),
  visualizer: nosStroke('<path d="M5 19v-5"/><path d="M9 19V9"/><path d="M13 19V5"/><path d="M17 19v-7"/><path d="M21 19v-3"/>'),
  download: nosStroke('<path d="M12 4.5v11"/><path d="M7.5 11L12 15.5 16.5 11"/><path d="M5 19.5h14"/>'),
  trash: nosStroke('<path d="M4.5 7h15"/><path d="M9.5 7V4.8h5V7"/>' +
    '<path d="M6.5 7l1 12.5h9L17.5 7"/><path d="M10.5 11v5"/><path d="M13.5 11v5"/>'),
  copy: nosStroke('<rect x="8.5" y="8.5" width="11" height="11" rx="1.6"/>' +
    '<path d="M15.5 5.5h-9a2 2 0 00-2 2v9"/>'),
  share: nosStroke('<circle cx="17.5" cy="6.5" r="2.4"/><circle cx="6.5" cy="12" r="2.4"/>' +
    '<circle cx="17.5" cy="17.5" r="2.4"/><path d="M8.7 10.8l6.6-3.1"/><path d="M8.7 13.2l6.6 3.1"/>'),
  sort: nosStroke('<path d="M4 8h10"/><path d="M4 12.5h7"/><path d="M4 17h4"/><path d="M18 5v14"/><path d="M15 16l3 3 3-3"/>'),
  refresh: nosStroke('<path d="M19.5 12a7.5 7.5 0 01-13 5"/><path d="M4.5 12a7.5 7.5 0 0113-5"/>' +
    '<path d="M17.5 3.5v4h-4"/><path d="M6.5 20.5v-4h4"/>'),

  /* --- chrome ---------------------------------------------------------- */
  minimize: nosStroke('<path d="M5 12h14"/>'),
  maximize: nosStroke('<rect x="5.5" y="5.5" width="13" height="13" rx="1.4"/>'),
  chromeMinimize: nosStroke('<path d="M5 12h14"/>'),
  chromeMaximize: nosStroke('<rect x="5.5" y="5.5" width="13" height="13" rx="1.4"/>'),
  chromeRestore: nosStroke('<rect x="4.5" y="8.5" width="11" height="11" rx="1.3"/>' +
    '<path d="M8.5 8.5v-4h11v11h-4"/>'),
  miniPlayer: nosStroke('<rect x="3.5" y="5" width="17" height="14" rx="1.6"/>' +
    '<circle cx="9" cy="12" r="2.2"/><path d="M13.5 10h4"/><path d="M13.5 14h4"/>'),
  plugin: nosStroke('<path d="M10 3.5H6.5a1 1 0 00-1 1V8"/><path d="M14 3.5h3.5a1 1 0 011 1V8"/>' +
    '<path d="M10 20.5H6.5a1 1 0 01-1-1V16"/><path d="M14 20.5h3.5a1 1 0 001-1V16"/>' +
    '<rect x="9.5" y="9.5" width="5" height="5" rx="1"/>'),
  store: nosStroke('<path d="M4.5 9.5h15V19a1.5 1.5 0 01-1.5 1.5H6A1.5 1.5 0 014.5 19z"/>' +
    '<path d="M3.5 9.5L5.5 4h13l2 5.5"/><path d="M9.5 13h5"/>'),
  album: nosStroke('<rect x="4" y="4" width="16" height="16" rx="1.6"/>' +
    '<circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="0.9" fill="currentColor"/>'),
  artist: nosStroke('<circle cx="12" cy="9" r="3.6"/><path d="M5 20c.9-3.6 3.6-5.5 7-5.5s6.1 1.9 7 5.5"/>'),
  genres: nosStroke('<path d="M4 12h3l2.5-5 5 10 2.5-5h3"/>'),
  radio: nosStroke('<circle cx="12" cy="12" r="2.2"/><path d="M8.4 8.4a5 5 0 000 7.2"/>' +
    '<path d="M15.6 15.6a5 5 0 000-7.2"/><path d="M5.6 5.6a9 9 0 000 12.8"/>' +
    '<path d="M18.4 18.4a9 9 0 000-12.8"/>'),
  moon: nosStroke('<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/>'),
  sparkles: nosStroke('<path d="M12 4.5l1.7 4.3 4.3 1.7-4.3 1.7L12 16.5l-1.7-4.3L6 10.5l4.3-1.7z"/>'),
  info: nosStroke('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="0.9" fill="currentColor"/>'),
  alert: nosStroke('<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V13"/><circle cx="12" cy="16.4" r="0.9" fill="currentColor"/>')
};

var nosCleanups = [];

try {
  if (LastWave && LastWave.ui && typeof LastWave.ui.registerIconPack === "function") {
    var offIcons = LastWave.ui.registerIconPack(NOS_ICONS, pluginId);
    if (typeof offIcons === "function") nosCleanups.push(offIcons);
  }
} catch (err) {
  if (window.console && console.warn) console.warn("[nothing-os] icon pack failed", err);
}

/* Activate CSS dot-matrix fill fallback on the home greeting if Doto fails to load. */
try {
  var nosActive = true;
  nosCleanups.push(function () {
    nosActive = false;
    document.documentElement.removeAttribute("data-nos-dot-fallback");
  });
  if (document.fonts && typeof document.fonts.load === "function") {
    document.fonts
      .load('700 48px "Doto"')
      .then(function (faces) {
        if (nosActive && (!faces || faces.length === 0)) {
          document.documentElement.setAttribute("data-nos-dot-fallback", "true");
        }
      })
      .catch(function () {
        if (nosActive) {
          document.documentElement.setAttribute("data-nos-dot-fallback", "true");
        }
      });
  } else {
    document.documentElement.setAttribute("data-nos-dot-fallback", "true");
  }
} catch (_) {}

return function cleanup() {
  for (var i = 0; i < nosCleanups.length; i++) {
    try {
      nosCleanups[i]();
    } catch (_) {}
  }
  nosCleanups.length = 0;
};
