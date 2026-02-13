// BaseNode.js — Shared wrapper component for all pipeline nodes

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children }) => {
  const inputCount = inputs.length;
  const outputCount = outputs.length;

  return (
    <div className="base-node">
      <div className="base-node-title">
        <span>{title}</span>
      </div>
      <div className="base-node-content">
        {children}
      </div>

      {inputs.map((input, index) => (
        <Handle
          key={`${id}-${input.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: `${((index + 1) / (inputCount + 1)) * 100}%` }}
          className="handle-target"
        />
      ))}

      {outputs.map((output, index) => (
        <Handle
          key={`${id}-${output.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: `${((index + 1) / (outputCount + 1)) * 100}%` }}
          className="handle-source"
        />
      ))}
    </div>
  );
};
