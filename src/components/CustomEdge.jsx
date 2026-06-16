import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath
} from "@xyflow/react";

function CustomEdge({

  id,

  sourceX,

  sourceY,

  targetX,

  targetY,

  sourcePosition,

  targetPosition,

  data

}) {

  const [

    edgePath,

    labelX,

    labelY

  ] = getBezierPath({

    sourceX,

    sourceY,

    sourcePosition,

    targetX,

    targetY,

    targetPosition

  });

  return (

    <>

      <BaseEdge

        path={edgePath}

        style={{

          stroke: "#0b72b9",

          strokeWidth: 1.8

        }}

      />

      <EdgeLabelRenderer>

        <div

          style={{

            position: "absolute",

            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,

            pointerEvents: "all",

            display: "flex",

            alignItems: "center",

            gap: "16px",

            background: "#fff",

            padding: "6px 14px",

            borderRadius: "20px",

            boxShadow:

              "0 2px 8px rgba(0,0,0,0.12)"

          }}

        >

          <button

            onClick={() =>

              data.onApprove(id)

            }

            style={{

              width: "22px",

              height: "22px",

              borderRadius: "50%",

              border: "1px solid #d9d9d9",

              cursor: "pointer",

              background:

                data.status === "approved"

                  ? "#22c55e"

                  : "#ffffff",

              color:

                data.status === "approved"

                  ? "#ffffff"

                  : "#1e293b",

              fontSize: "12px",

              fontWeight: "600"

            }}

          >

            ✓

          </button>

          <button

            onClick={() =>

              data.onReject(id)

            }

            style={{

              width: "22px",

              height: "22px",

              borderRadius: "50%",

              border: "1px solid #d9d9d9",

              cursor: "pointer",

              background:

                data.status === "rejected"

                  ? "#ef4444"

                  : "#ffffff",

              color:

                data.status === "rejected"

                  ? "#ffffff"

                  : "#1e293b",

              fontSize: "12px",

              fontWeight: "600"

            }}

          >

            ✕

          </button>

        </div>

      </EdgeLabelRenderer>

    </>

  );
}

export default CustomEdge;