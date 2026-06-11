import { useState, useCallback } from "react";

import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType
} from "@xyflow/react";

import Sidebar from "./components/Sidebar";
import WorkflowCanvas from "./components/WorkflowCanvas";
import CustomNode from "./components/CustomNode";

import "./App.css";

function App() {

  const [nodes, setNodes] = useState([
    {
      id: "start",
      position: {
        x: 400,
        y: 50
      },
      data: {
        label: "Start",
        type: "Start"
      },
      type: "custom"
    }
  ]);

  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  const nodeTypes = {
    custom: CustomNode
  };

  const addNode = (label) => {

    const nodeId = Date.now().toString();

    const newNode = {
      id: nodeId,

      position: {
        x: 400,
        y: 150 + (nodes.length * 120)
      },

      data: {
        label,
        type: label
      },

      type: "custom"
    };

    setNodes((prev) => [...prev, newNode]);

    // Auto connect first workflow node to Start
    if (nodes.length === 1 && label !== "End") {
      setEdges((prev) => [
        ...prev,
        {
          id: `start-${nodeId}`,
          source: "start",
          target: nodeId,
          animated: true,
          markerEnd: {
            type: MarkerType.ArrowClosed
          }
        }
      ]);
    }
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
  (params) => {

    const sourceNode = nodes.find(
      (node) => node.id === params.source
    );

    const targetNode = nodes.find(
      (node) => node.id === params.target
    );

    if (!sourceNode || !targetNode) return;

    // Start node cannot receive connections
    if (targetNode.data.type === "Start") {
      alert("Start node cannot have incoming connections");
      return;
    }

    // End node cannot send connections
    if (sourceNode.data.type === "End") {
      alert("End node cannot have outgoing connections");
      return;
    }

    const outgoingCount = edges.filter(
      (edge) => edge.source === params.source
    ).length;

    const incomingCount = edges.filter(
      (edge) => edge.target === params.target
    ).length;

    // Max 2 outgoing except End
    if (
      sourceNode.data.type !== "End" &&
      outgoingCount >= 2
    ) {
      alert("Maximum 2 outgoing connections allowed");
      return;
    }

    // End node can receive unlimited connections
    if (
      targetNode.data.type !== "End" &&
      incomingCount >= 2
    ) {
      alert("Maximum 2 incoming connections allowed");
      return;
    }

    setEdges((eds) =>
      addEdge(
        {
          ...params,
          animated: true,
          markerEnd: {
            type: MarkerType.ArrowClosed
          }
        },
        eds
      )
    );
  },
  [nodes, edges]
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

    if (selectedNode.id === "start") {
      alert("Start node cannot be edited");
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

    if (selectedNode.id === "start") {
      alert("Start node cannot be deleted");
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