// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { useShallow } from 'zustand/react/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const [loading, setLoading] = useState(false);
    const { nodes, edges } = useStore(useShallow(selector));

    const handleSubmit = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:8000/pipelines/parse', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nodes, edges }),
        });

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        alert(
          `Pipeline Analysis:\n` +
          `\u2022 Nodes: ${data.num_nodes}\n` +
          `\u2022 Edges: ${data.num_edges}\n` +
          `\u2022 Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
        );
      } catch (error) {
        alert(`Error: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    return (
        <div className="submit-bar">
            <button
              className="submit-btn"
              type="button"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Analyzing...' : 'Submit'}
            </button>
        </div>
    );
};
