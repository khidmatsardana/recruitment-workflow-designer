import React from "react";
import { Handle, Position } from "@xyflow/react";

function CustomNode({ data }) {

  const getColor = () => {

    switch (data.type) {

      case "user":
        return "#5B8FF9";

      case "application":
        return "#61DDAA";

      case "role":
        return "#F6BD16";

      case "permission":
        return "#9270CA";

      default:
        return "#64748B";
    }
  };

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        style={{ opacity: 0 }}
      />

      <div
        style={{
          background: getColor(),
          color: "white",
          padding: "10px 14px",
          borderRadius: "6px",
          minWidth: "140px",
          textAlign: "center",
          fontWeight: "500",
          border: "1px solid rgba(0,0,0,0.1)",
          cursor: "pointer"
        }}
      >
        {data.children?.length > 0
          ? `${data.expanded ? "▼" : "▶"} ${data.label}`
          : data.label}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        style={{ opacity: 0 }}
      />
    </>
  );
}

export default CustomNode;