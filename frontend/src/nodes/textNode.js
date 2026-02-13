// textNode.js

import { useState, useRef, useEffect, useMemo } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Auto-resize textarea (width + height)
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      // Reset to measure natural size
      textarea.style.height = 'auto';
      textarea.style.width = 'auto';

      // Measure the longest line for width
      const lines = currText.split('\n');
      const longestLine = lines.reduce((a, b) => (a.length > b.length ? a : b), '');
      const charWidth = 7.8; // approx monospace char width at 12px
      const minWidth = 180;
      const computedWidth = Math.max(minWidth, longestLine.length * charWidth + 24);

      textarea.style.width = `${computedWidth}px`;
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [currText]);

  // Extract unique variable names from {{varName}} patterns
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const vars = new Set();
    let match;
    while ((match = regex.exec(currText)) !== null) {
      vars.add(match[1]);
    }
    return Array.from(vars).sort();
  }, [currText]);

  const totalLeftHandles = variables.length;

  return (
    <div className="base-node">
      <div className="base-node-title">
        <span>Text</span>
      </div>
      <div className="base-node-content">
        <label className="node-field">
          <span className="node-field-label">Text:</span>
          <textarea
            ref={textareaRef}
            className="node-textarea"
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
            rows={1}
          />
        </label>
      </div>

      {/* Dynamic variable input handles */}
      {variables.map((varName, index) => (
        <Handle
          key={`${id}-var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${varName}`}
          style={{ top: `${((index + 1) / (totalLeftHandles + 1)) * 100}%` }}
          className="handle-target"
        />
      ))}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="handle-source"
      />
    </div>
  );
};
