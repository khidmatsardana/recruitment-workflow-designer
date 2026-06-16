import {
  ReactFlow,
  Background,
  Controls
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import CustomEdge from "./CustomEdge";

function WorkflowCanvas({

  nodes,

  edges,

  onNodesChange,

  onEdgesChange,

  nodeTypes,

  onNodeClick,

  onApprove,

  onReject,

  edgeActions = {},

  comments,

  saveComment

}) {

  const edgeTypes = {

    custom: CustomEdge

  };

  const updatedNodes = nodes.map(

    (node) => ({

      ...node,

      data: {

        ...node.data,

        comment:

          comments[node.id] ||

          "",

        saveComment

      }

    })

  );

  const updatedEdges = edges.map(

    (edge) => ({

      ...edge,

      type: "custom",

      data: {

        status:

          edgeActions?.[edge.id] ||

          "neutral",

        onApprove,

        onReject

      }

    })

  );

  return (

    <div

      style={{

        width: "100%",

        height: "calc(100vh - 60px)",

        overflow: "hidden"

      }}

    >

      <ReactFlow

        nodes={updatedNodes}

        edges={updatedEdges}

        edgeTypes={edgeTypes}

        nodeTypes={nodeTypes}

        onNodesChange={onNodesChange}

        onEdgesChange={onEdgesChange}

        onNodeClick={onNodeClick}

        

        nodeExtent={[

          [0, 0],

          [5000, 5000]

        ]}

      >

        <Background

          gap={20}

          size={1}

        />

        <Controls />

      </ReactFlow>

    </div>

  );
}

export default WorkflowCanvas;