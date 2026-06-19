import {
  Handle,
  Position,
} from "reactflow";

export default function TeamNode({
  data,
}) {
  return (
    <>
      <Handle
        id="top"
        type="target"
        position={Position.Top}
      />

      <Handle
        id="left"
        type="source"
        position={Position.Left}
      />

      <Handle
        id="right"
        type="source"
        position={Position.Right}
      />

      <Handle
        id="bottom"
        type="source"
        position={Position.Bottom}
      />

      <div>
        {data.label}
      </div>
    </>
  );
}