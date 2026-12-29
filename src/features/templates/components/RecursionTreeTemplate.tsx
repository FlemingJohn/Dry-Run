import type { ReactNode } from "react";
import type { TreeNode } from "../../../shared/types/boardState";
import type { RecursionTreeTemplateProps } from "../interfaces/RecursionTreeTemplateProps";
import { HandwrittenText } from "../../handwriting/components/HandwrittenText";
import { SketchBox } from "../../handwriting/components/SketchBox";

function groupChildrenByParent(nodes: TreeNode[]): Map<string, TreeNode[]> {
  const childrenByParent = new Map<string, TreeNode[]>();
  for (const node of nodes) {
    const siblings = childrenByParent.get(node.parent);
    if (siblings === undefined) {
      childrenByParent.set(node.parent, [node]);
    } else {
      siblings.push(node);
    }
  }
  return childrenByParent;
}

function buildBranch(parentId: string, childrenByParent: Map<string, TreeNode[]>): ReactNode {
  const children = childrenByParent.get(parentId);
  if (children === undefined) {
    return null;
  }
  const branches: ReactNode[] = [];
  for (const child of children) {
    branches.push(
      <li className="recursion-tree-node" key={child.id}>
        <SketchBox>
          <HandwrittenText text={child.text} />
        </SketchBox>
        {buildBranch(child.id, childrenByParent)}
      </li>,
    );
  }
  return <ul className="recursion-tree-level">{branches}</ul>;
}

export function RecursionTreeTemplate(props: RecursionTreeTemplateProps) {
  const childrenByParent = groupChildrenByParent(props.state.treeNodes);

  return (
    <section className="recursion-tree-template">
      <HandwrittenText className="template-label" text={props.state.item.label} />
      <div className="recursion-tree">{buildBranch("", childrenByParent)}</div>
    </section>
  );
}
