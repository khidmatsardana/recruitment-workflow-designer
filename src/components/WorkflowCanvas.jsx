import {
  ReactFlow,
  Background,
  Controls
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

function WorkflowCanvas({
  nodes,
  edges,
  onConnect,
  onNodesChange,
  onEdgesChange,
  nodeTypes,
  onNodeClick
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "calc(100vh - 80px)",
        overflow: "hidden"
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onConnect={onConnect}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}

        nodeExtent={[
          [350, 0],     // Prevent dragging behind sidebar
          [3000, 3000]
        ]}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default WorkflowCanvas;