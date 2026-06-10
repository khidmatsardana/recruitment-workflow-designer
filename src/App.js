import { useState, useCallback } from "react";

import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges
} from "@xyflow/react";

import Sidebar from "./components/Sidebar";
import WorkflowCanvas from "./components/WorkflowCanvas";
import CustomNode from "./components/CustomNode";

import "./App.css";

function App() {

  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  const nodeTypes = {
    custom: CustomNode
  };

const addNode = (label) => {

  const newNode = {
    id: Date.now().toString(),

    position: {
      x: 400,
      y: 100 + (nodes.length * 100)
    },

    data: {
      label: label,
      type: label
    },

    type: "custom"
  };

  setNodes((prev) => [...prev, newNode]);
};

  const onNodesChange = useCallback(
    (changes) =>
      setNodes((nds) =>
        applyNodeChanges(changes, nds)
      ),
    []
  );

  const onEdgesChange = useCallback(
    (changes) =>
      setEdges((eds) =>
        applyEdgeChanges(changes, eds)
      ),
    []
  );

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(params, eds)
      ),
    []
  );

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  const saveWorkflow = () => {

    localStorage.setItem(
      "recruitmentWorkflow",
      JSON.stringify({
        nodes,
        edges
      })
    );

    alert("Workflow Saved");
  };

  const loadWorkflow = () => {

    const data = JSON.parse(
      localStorage.getItem(
        "recruitmentWorkflow"
      )
    );

    if (data) {
      setNodes(data.nodes);
      setEdges(data.edges);
    }
  };

  const editNode = () => {

    if (!selectedNode) {
      alert("Select a node first");
      return;
    }

    const newLabel = prompt(
      "Enter new node name",
      selectedNode.data.label
    );

    if (!newLabel) return;

    setNodes(
      nodes.map((node) =>
        node.id === selectedNode.id
          ? {
              ...node,
              data: {
                ...node.data,
                label: newLabel
              }
            }
          : node
      )
    );
  };

  const deleteNode = () => {

    if (!selectedNode) {
      alert("Select a node first");
      return;
    }

    setNodes(
      nodes.filter(
        (node) =>
          node.id !== selectedNode.id
      )
    );

    setEdges(
      edges.filter(
        (edge) =>
          edge.source !== selectedNode.id &&
          edge.target !== selectedNode.id
      )
    );

    setSelectedNode(null);
  };

  return (
    <div className="app">

      <Sidebar addNode={addNode} />

      <div className="main">

        <div className="toolbar">

          <h2>
            Recruitment Workflow Designer
          </h2>

          <button
            onClick={saveWorkflow}
            style={{ marginRight: "10px" }}
          >
            Save Workflow
          </button>

          <button
            onClick={loadWorkflow}
            style={{ marginRight: "10px" }}
          >
            Load Workflow
          </button>

          <button
            onClick={editNode}
            style={{ marginRight: "10px" }}
          >
            Edit Node
          </button>

          <button onClick={deleteNode}>
            Delete Node
          </button>

        </div>

        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onConnect={onConnect}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
        />

      </div>

    </div>
  );
}

export default App;