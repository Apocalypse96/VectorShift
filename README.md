# VectorShift Pipeline Builder

A visual workflow/pipeline builder built with **React + ReactFlow** on the frontend and **Python + FastAPI** on the backend. Users can drag-and-drop nodes onto a canvas, connect them with edges, and submit the pipeline for DAG (Directed Acyclic Graph) validation.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, ReactFlow 11, Zustand 5 |
| Backend | Python, FastAPI, Pydantic |
| Styling | CSS Custom Properties (design tokens) |

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- Python 3.9+

### Frontend

```bash
cd frontend
npm install
npm start
```

Runs on [http://localhost:3000](http://localhost:3000)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # macOS/Linux
pip install fastapi uvicorn
uvicorn main:app --reload
```

Runs on [http://localhost:8000](http://localhost:8000)

---

## Project Structure

```
Vector/
├── backend/
│   └── main.py                  # FastAPI server + DAG detection
├── frontend/
│   └── src/
│       ├── nodes/
│       │   ├── BaseNode.js      # Shared node wrapper (handles, title, card)
│       │   ├── createNode.js    # Factory function for declarative nodes
│       │   ├── configNodes.js   # 5 new nodes built with factory
│       │   ├── inputNode.js     # Input node
│       │   ├── outputNode.js    # Output node
│       │   ├── llmNode.js       # LLM node
│       │   └── textNode.js      # Text node (auto-resize + variable handles)
│       ├── store.js             # Zustand state management
│       ├── ui.js                # ReactFlow canvas
│       ├── toolbar.js           # Draggable node toolbar
│       ├── draggableNode.js     # Draggable node component
│       ├── submit.js            # Submit button + API integration
│       ├── App.js               # Root layout
│       └── index.css            # Design system
```

---

## Implementation Details

### Part 1: Node Abstraction

Instead of duplicating code across every node, the architecture uses two core abstractions:

- **`BaseNode.js`** — A shared wrapper component that handles:
  - Title bar rendering
  - Input/output handle positioning (auto-calculated from config arrays)
  - Card styling via CSS classes
  - Children slot for custom content

- **`createNode.js`** — A factory function that takes a declarative config and returns a complete React component:

```js
const MyNode = createNode({
  type: 'myNode',
  title: 'My Node',
  inputs: [{ id: 'in' }],
  outputs: [{ id: 'out' }],
  fields: [
    { name: 'url', label: 'URL', type: 'text', defaultValue: '' },
    { name: 'method', label: 'Method', type: 'select', options: [...] }
  ]
});
```

**5 demonstration nodes** built with the factory (each ~15-20 lines of config):

| Node | Purpose | Inputs | Outputs |
|------|---------|--------|---------|
| API | HTTP request config | body | response |
| Condition | Boolean branching | input | true, false |
| Math | Arithmetic operations | a, b | result |
| Delay | Timed delay | input | output |
| JSON Transform | Data transformation | input | output |

### Part 2: Styling

A complete design system built with CSS custom properties:

- **Color palette**: Slate/blue dark theme (`--color-bg`, `--color-surface`, `--color-accent`)
- **Components**: Node cards, handles, toolbar, submit bar, canvas controls
- **Interactions**: Hover highlights, border glow, scale transitions on handles
- **Typography**: System font stack with monospace for code inputs

### Part 3: Text Node Logic

The Text node has two enhanced behaviors:

**Auto-resizing textarea:**
- Replaces the original fixed `<input>` with a `<textarea>`
- Uses `useRef` + `useEffect` to dynamically set `height = scrollHeight` and width based on the longest line
- Node grows/shrinks naturally as the user types

**Dynamic variable handles:**
- Parses text with regex: `/\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g`
- Extracts unique variable names, sorted alphabetically
- Renders a left-side input Handle for each variable
- Handles update reactively as text changes
- Example: typing `{{foo}} and {{bar}}` creates two input handles (`bar`, `foo`)

### Part 4: Backend Integration

**Frontend (`submit.js`):**
- Reads nodes and edges from Zustand store
- POSTs JSON `{ nodes, edges }` to `http://localhost:8000/pipelines/parse`
- Displays an alert with the analysis results
- Handles loading state and network errors

**Backend (`main.py`):**
- CORS middleware configured for `localhost:3000`
- Pydantic models for request/response validation
- **Kahn's algorithm** for DAG detection:
  1. Build adjacency list from edges
  2. Compute in-degree for each node
  3. Process nodes with in-degree 0 via BFS
  4. If all nodes processed → `is_dag = True`
- Time complexity: O(V + E)

**Response format:**
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

---

## Available Node Types

| Type | Key | Description |
|------|-----|-------------|
| Input | `customInput` | Pipeline entry point with name and type config |
| Output | `customOutput` | Pipeline exit point with name and type config |
| LLM | `llm` | Language model node with system/prompt inputs |
| Text | `text` | Text template with dynamic `{{variable}}` handles |
| API | `api` | HTTP request with URL and method config |
| Condition | `condition` | Boolean branching with true/false outputs |
| Math | `math` | Arithmetic operations (add, subtract, multiply, divide) |
| Delay | `delay` | Timed delay with configurable duration |
| JSON Transform | `jsonTransform` | Data transformation with JSONPath template |
