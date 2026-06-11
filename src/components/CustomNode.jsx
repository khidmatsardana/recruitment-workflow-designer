import React from "react";
import { Handle, Position } from "@xyflow/react";

function CustomNode({ data }) {
  const getColor = () => {
    switch (data.type) {
      case "Start":
        return "#22C55E";

      case "HR Screening":
        return "#2563EB";

      case "Technical Interview":
        return "#7C3AED";

      case "Manager Round":
        return "#F59E0B";

      case "Offer Letter":
        return "#10B981";

      case "Document Verification":
        return "#06B6D4";

      case "Joining":
        return "#22C55E";

      case "Rejected":
        return "#EF4444";

      case "End":
        return "#DC2626";

      default:
        return "#64748B";
    }
  };

return (
  <>
    {data.type !== "Start" && (
      <Handle
        type="target"
        position={Position.Top}
      />
    )}

    <div
      style={{
        background: getColor(),
        color: "white",
        padding: "12px 20px",
        borderRadius: "10px",
        minWidth: "180px",
        textAlign: "center",
        fontWeight: "bold",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
      }}
    >
      {data.label}
    </div>

    {data.type !== "End" && (
      <Handle
        type="source"
        position={Position.Bottom}
      />
    )}
  </>
);
}

export default CustomNode;