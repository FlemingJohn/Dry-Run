import pageMountStyles from "../shared/styles/pageMount.css?inline";

const pageStyleId = "dryrun-page-styles";

export function addPageStyles() {
  if (document.getElementById(pageStyleId) !== null) {
    return;
  }
  const styleElement = document.createElement("style");
  styleElement.id = pageStyleId;
  styleElement.textContent = pageMountStyles;
  document.head.appendChild(styleElement);
}
