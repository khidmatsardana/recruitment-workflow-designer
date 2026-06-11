import { useState, useCallback } from "react";

import {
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

  const nodeTypes = {
    custom: CustomNode
  };

  const loadUser = (user) => {

    setNodes([
      {
        id: user.id,
        position: {
          x: 600,
          y: 300
        },
        data: {
          ...user,
          expanded: false
        },
        type: "custom"
      }
    ]);

    setEdges([]);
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

  const getDescendantIds = (nodeId) => {

    const directChildren = edges
      .filter((edge) => edge.source === nodeId)
      .map((edge) => edge.target);

    let descendants = [...directChildren];

    directChildren.forEach((childId) => {
      descendants = [
        ...descendants,
        ...getDescendantIds(childId)
      ];
    });

    return descendants;
  };

  const onNodeClick = (event, node) => {

    const children = node.data.children;

    if (!children || children.length === 0) {
      return;
    }

    const childExists = edges.some(
      (edge) => edge.source === node.id
    );

    // COLLAPSE
    if (childExists) {

      const allDescendants =
        getDescendantIds(node.id);

      setNodes((prev) =>
        prev
          .filter(
            (n) =>
              !allDescendants.includes(n.id)
          )
          .map((n) =>
            n.id === node.id
              ? {
                  ...n,
                  data: {
                    ...n.data,
                    expanded: false
                  }
                }
              : n
          )
      );

      setEdges((prev) =>
        prev.filter(
          (e) =>
            !allDescendants.includes(e.source) &&
            !allDescendants.includes(e.target)
        )
      );

      return;
    }

    const totalChildren = children.length;

    const newNodes = children.map((child, index) => {

      let x = node.position.x;
      let y = node.position.y;

      // USER → APPLICATIONS
      if (node.data.type === "user") {

        x = node.position.x + 250;

        y =
          node.position.y +
          (index - (totalChildren - 1) / 2) * 180;
      }

      // APPLICATION → ROLE
      else if (node.data.type === "application") {

        x = node.position.x + 250;
        y = node.position.y;
      }

      // ROLE → PERMISSIONS
else if (node.data.type === "role") {

  x = node.position.x + 200;

  if (index === 0) {
    y = node.position.y - 80;
  } else {
    y = node.position.y + 80;
  }
}
      return {
        id: child.id,

        position: {
          x,
          y
        },

        data: {
          ...child,
          expanded: false
        },

        type: "custom"
      };
    });

    const newEdges = children.map(
      (child) => ({
        id: `${node.id}-${child.id}`,
        source: node.id,
        target: child.id,
        animated: false
      })
    );

    setNodes((prev) => {

      const updatedParent = prev.map(
        (n) =>
          n.id === node.id
            ? {
                ...n,
                data: {
                  ...n.data,
                  expanded: true
                }
              }
            : n
      );

      return [
        ...updatedParent,
        ...newNodes
      ];
    });

    setEdges((prev) => [
      ...prev,
      ...newEdges
    ]);
  };

  return (
    <div className="app">

      <Sidebar loadUser={loadUser} />

      <div className="main">

        <div className="toolbar">
          <h2>User Access Hierarchy</h2>
        </div>

        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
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