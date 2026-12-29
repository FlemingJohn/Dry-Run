import caveatFontPath from "@fontsource/caveat/files/caveat-latin-400-normal.woff2?url";

export function loadHandwritingFont() {
  const fontUrl = chrome.runtime.getURL(caveatFontPath);
  const fontFace = new FontFace("Caveat", "url(" + fontUrl + ")");
  document.fonts.add(fontFace);
  fontFace.load().catch(ignoreFontFailure);
}

function ignoreFontFailure() {
  return null;
}
