import type { ReactNode } from "react";
import type { TraceTableTemplateProps } from "../interfaces/TraceTableTemplateProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

function buildHeadingCells(columns: string[]): ReactNode[] {
  const cells: ReactNode[] = [];
  for (const column of columns) {
    cells.push(<th key={column}>{column}</th>);
  }
  return cells;
}

function buildRow(values: string[], rowIndex: number): ReactNode {
  const cells: ReactNode[] = [];
  for (let columnIndex = 0; columnIndex < values.length; columnIndex++) {
    cells.push(
      <td key={columnIndex}>
        <HandwrittenText text={values[columnIndex]} />
      </td>,
    );
  }
  return <tr key={rowIndex}>{cells}</tr>;
}

export function TraceTableTemplate(props: TraceTableTemplateProps) {
  const rows: ReactNode[] = [];
  for (let rowIndex = 0; rowIndex < props.state.traceRows.length; rowIndex++) {
    rows.push(buildRow(props.state.traceRows[rowIndex], rowIndex));
  }

  return (
    <section className="trace-table-template">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <SketchBox className="trace-table-frame">
        <table className="trace-table">
          <thead>
            <tr>{buildHeadingCells(props.state.item.columns)}</tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </SketchBox>
    </section>
  );
}
