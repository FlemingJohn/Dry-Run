import themeStyles from "../shared/styles/theme.css?inline";
import handwrittenTextStyles from "../features/handwriting/styles/HandwrittenText.css?inline";
import sketchBoxStyles from "../features/handwriting/styles/SketchBox.css?inline";
import templateLabelStyles from "../features/templates/styles/TemplateLabel.css?inline";
import arrayTemplateStyles from "../features/templates/styles/ArrayTemplate.css?inline";
import hashTableTemplateStyles from "../features/templates/styles/HashTableTemplate.css?inline";
import traceTableTemplateStyles from "../features/templates/styles/TraceTableTemplate.css?inline";
import recursionTreeTemplateStyles from "../features/templates/styles/RecursionTreeTemplate.css?inline";
import stackTemplateStyles from "../features/templates/styles/StackTemplate.css?inline";
import freeformSketchStyles from "../features/freeform/styles/FreeformSketch.css?inline";
import lessonIntroStyles from "../features/lesson/styles/LessonIntro.css?inline";
import keyPointsStyles from "../features/lesson/styles/KeyPoints.css?inline";
import stepNarrationStyles from "../features/lesson/styles/StepNarration.css?inline";
import whiteboardAppStyles from "../features/whiteboard/styles/WhiteboardApp.css?inline";
import boardCanvasStyles from "../features/whiteboard/styles/BoardCanvas.css?inline";

export function createShadowStyleElement(): HTMLStyleElement {
  const styleElement = document.createElement("style");
  styleElement.textContent = [
    themeStyles,
    handwrittenTextStyles,
    sketchBoxStyles,
    templateLabelStyles,
    arrayTemplateStyles,
    hashTableTemplateStyles,
    traceTableTemplateStyles,
    recursionTreeTemplateStyles,
    stackTemplateStyles,
    freeformSketchStyles,
    lessonIntroStyles,
    keyPointsStyles,
    stepNarrationStyles,
    whiteboardAppStyles,
    boardCanvasStyles,
  ].join("\n");
  return styleElement;
}
