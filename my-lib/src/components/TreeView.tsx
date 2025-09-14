import type { TreeNodeProps } from './types/data.ts';

export interface TreeViewProps {
  nodes: TreeNodeProps[];
}

export const TreeView: React.FC<TreeViewProps> = ({ nodes }) => {
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.id}>{node.label}</li>
      ))}
    </ul>
  );
};
