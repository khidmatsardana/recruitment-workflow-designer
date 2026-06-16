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

  const [edgeActions, setEdgeActions] = useState({});

  const [comments, setComments] = useState({});

  const nodeTypes = {
    custom: CustomNode
  };

  // ---------- LOAD USER ----------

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

    setEdgeActions({});

    setComments({});
  };

  // ---------- REACTFLOW ----------

  const onNodesChange = useCallback(

    (changes) =>

      setNodes((nds) =>

        applyNodeChanges(

          changes,

          nds

        )

      ),

    []

  );

  const onEdgesChange = useCallback(

    (changes) =>

      setEdges((eds) =>

        applyEdgeChanges(

          changes,

          eds

        )

      ),

    []

  );

  // ---------- APPROVE ----------

const onApprove = (edgeId) => {

  const edge = edges.find(

    (e) => e.id === edgeId

  );

  if (!edge) return;

  const startNode = edge.target;

  const updated = {};

  const visit = (nodeId) => {

    edges.forEach((e) => {

      if (e.source === nodeId) {

        updated[e.id] = "approved";

        visit(e.target);

      }

    });

  };

  updated[edgeId] =

    edgeActions[edgeId] === "approved"

      ? "neutral"

      : "approved";

  if (

    updated[edgeId] ===

    "approved"

  ) {

    visit(startNode);

  }

  setEdgeActions((prev) => ({

    ...prev,

    ...updated

  }));

};

  // ---------- REJECT ----------

const onReject = (edgeId) => {

  const edge = edges.find(

    (e) => e.id === edgeId

  );

  if (!edge) return;

  const startNode = edge.target;

  const updated = {};

  const visit = (nodeId) => {

    edges.forEach((e) => {

      if (e.source === nodeId) {

        updated[e.id] = "rejected";

        visit(e.target);

      }

    });

  };

  updated[edgeId] =

    edgeActions[edgeId] === "rejected"

      ? "neutral"

      : "rejected";

  if (

    updated[edgeId] ===

    "rejected"

  ) {

    visit(startNode);

  }

  setEdgeActions((prev) => ({

    ...prev,

    ...updated

  }));

};

  // ---------- SAVE COMMENT ----------

  const saveComment = (

    nodeId,

    text

  ) => {

    setComments((prev) => ({

      ...prev,

      [nodeId]: text

    }));
  };

  // ---------- FIND CHILDREN ----------

  const getDescendantIds = (

    nodeId

  ) => {

    const directChildren =

      edges

        .filter(

          (edge) =>

            edge.source === nodeId

        )

        .map(

          (edge) =>

            edge.target

        );

    let descendants = [

      ...directChildren

    ];

    directChildren.forEach(

      (childId) => {

        descendants = [

          ...descendants,

          ...getDescendantIds(

            childId

          )

        ];
      }

    );

    return descendants;
  };

  // ---------- NODE CLICK ----------

  const onNodeClick = (

    event,

    node

  ) => {

    const children =

      node.data.children;

    if (

      !children ||

      children.length === 0

    ) {

      return;
    }

    const childExists =

      edges.some(

        (edge) =>

          edge.source === node.id

      );

    // ---------- COLLAPSE ----------

    if (childExists) {

      const allDescendants =

        getDescendantIds(

          node.id

        );

      setNodes((prev) =>

        prev

          .filter(

            (n) =>

              !allDescendants.includes(

                n.id

              )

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

            !allDescendants.includes(

              e.source

            ) &&

            !allDescendants.includes(

              e.target

            )

        )

      );

      return;
    }

    // ---------- EXPAND ----------

    const totalChildren =

      children.length;

    const newNodes =

      children.map(

        (

          child,

          index

        ) => {

          let x =

            node.position.x;

          let y =

            node.position.y;

          // USER → APPLICATION

          if (

            node.data.type ===

            "user"

          ) {

            x =

              node.position.x +

              340;

            y =

              node.position.y +

              (

                index -

                (

                  totalChildren -

                  1

                ) /

                2

              ) *

                220;
          }

          // APPLICATION → ROLE

          else if (

            node.data.type ===

            "application"

          ) {

            x =

              node.position.x +

              250;

            y =

              node.position.y;
          }

          // ROLE → PERMISSION

          else if (

            node.data.type ===

            "role"

          ) {

            x =

              node.position.x +

              220;

            y =

              index === 0

                ? node.position.y -

                  80

                : node.position.y +

                  80;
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
        }

      );

    const newEdges =

      children.map(

        (child) => ({

          id:

            `${node.id}-${child.id}`,

          source: node.id,

          target: child.id,

          animated: false

        })

      );

    setNodes((prev) => {

      const updatedParent =

        prev.map((n) =>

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

<div className="top-navbar">

  <div className="logo-space">

    IdentityBridge

  </div>

  <div className="nav-links">

    <div>Dashboard</div>

    <div>Configuration Hub</div>

    <div className="active-nav">

      User Repository

    </div>

    <div>Compliance</div>

    <div>Access Management</div>

  </div>

  <div className="profile-area">

    John Smith ▼

  </div>

</div>

  <div className="content-area">

    <Sidebar

      loadUser={loadUser}

    />

    <div className="main">

      <div className="toolbar">

        <h2>

          Campaign user access history - Campaign for Delhi Site

        </h2>

      </div>

      <WorkflowCanvas

        nodes={nodes}

        edges={edges}

        onNodesChange={onNodesChange}

        onEdgesChange={onEdgesChange}

        nodeTypes={nodeTypes}

        onNodeClick={onNodeClick}

        onApprove={onApprove}

        onReject={onReject}

        edgeActions={edgeActions}

        comments={comments}

        saveComment={saveComment}

      />

    </div>

  </div>

</div>

);


}

export default App;