// configNodes.js — 5 declarative nodes using createNode factory

import { createNode } from './createNode';

// 1. API Node — URL input, method select, input/output handles
export const APINode = createNode({
  type: 'api',
  title: 'API',
  inputs: [{ id: 'body' }],
  outputs: [{ id: 'response' }],
  fields: [
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      defaultValue: 'https://api.example.com',
    },
    {
      name: 'method',
      label: 'Method',
      type: 'select',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ],
    },
  ],
});

// 2. Condition Node — expression input, true/false outputs
export const ConditionNode = createNode({
  type: 'condition',
  title: 'Condition',
  inputs: [{ id: 'input' }],
  outputs: [{ id: 'true' }, { id: 'false' }],
  fields: [
    {
      name: 'expression',
      label: 'Expression',
      type: 'text',
      defaultValue: 'value > 0',
    },
  ],
});

// 3. Math Node — operation select, two inputs, one output
export const MathNode = createNode({
  type: 'math',
  title: 'Math',
  inputs: [{ id: 'a' }, { id: 'b' }],
  outputs: [{ id: 'result' }],
  fields: [
    {
      name: 'operation',
      label: 'Operation',
      type: 'select',
      defaultValue: 'add',
      options: [
        { value: 'add', label: 'Add' },
        { value: 'subtract', label: 'Subtract' },
        { value: 'multiply', label: 'Multiply' },
        { value: 'divide', label: 'Divide' },
      ],
    },
  ],
});

// 4. Delay Node — duration input, passthrough handles
export const DelayNode = createNode({
  type: 'delay',
  title: 'Delay',
  inputs: [{ id: 'input' }],
  outputs: [{ id: 'output' }],
  fields: [
    {
      name: 'duration',
      label: 'Duration (ms)',
      type: 'number',
      defaultValue: '1000',
    },
  ],
});

// 5. JSON Transform Node — JSONPath/template input, input/output handles
export const JSONTransformNode = createNode({
  type: 'jsonTransform',
  title: 'JSON Transform',
  inputs: [{ id: 'input' }],
  outputs: [{ id: 'output' }],
  fields: [
    {
      name: 'template',
      label: 'Template',
      type: 'text',
      defaultValue: '$.data',
    },
  ],
});
