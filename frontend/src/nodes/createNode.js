// createNode.js — Factory function for declarative node creation

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const createNode = ({ type, title, inputs = [], outputs = [], fields = [] }) => {
  const NodeComponent = ({ id, data }) => {
    const initialState = {};
    fields.forEach((field) => {
      initialState[field.name] = data?.[field.name] ?? field.defaultValue ?? '';
    });

    const [fieldValues, setFieldValues] = useState(initialState);

    const handleChange = (fieldName, value) => {
      setFieldValues((prev) => ({ ...prev, [fieldName]: value }));
    };

    return (
      <BaseNode id={id} title={title} inputs={inputs} outputs={outputs}>
        {fields.map((field) => (
          <label key={field.name} className="node-field">
            <span className="node-field-label">{field.label}:</span>
            {field.type === 'select' ? (
              <select
                value={fieldValues[field.name]}
                onChange={(e) => handleChange(field.name, e.target.value)}
              >
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || 'text'}
                value={fieldValues[field.name]}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
            )}
          </label>
        ))}
      </BaseNode>
    );
  };

  NodeComponent.displayName = `${type}Node`;
  return NodeComponent;
};
