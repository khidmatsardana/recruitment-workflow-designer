import React, {

  useState

} from "react";

import {

  Handle,

  Position

} from "@xyflow/react";

function CustomNode({

  data

}) {

  const [

    showComment,

    setShowComment

  ] = useState(false);

  const [

    text,

    setText

  ] = useState(

    data.comment || ""

  );

  const save = (

    e

  ) => {

    e.stopPropagation();

    data.saveComment(

      data.id,

      text

    );

    setShowComment(false);
  };

  return (

    <>

      <Handle

        type="target"

        position={Position.Left}

        style={{

          opacity: 0

        }}

      />

      <div className="custom-node">

        <div className="node-title">

          {

            data.children?.length > 0

              ? data.expanded

                ? "▼ "

                : "▶ "

              : ""

          }

          {data.label}

        </div>

        {

          data.type === "role" && (

            <button

              className="comment-button"

              onClick={(e) => {

                e.stopPropagation();

                setShowComment(

                  !showComment

                );

              }}

            >

              💬

            </button>

          )

        }

        {

          showComment && (

            <div

              className="comment-box"

              onClick={(e) =>

                e.stopPropagation()

              }

            >

              <textarea

                rows="4"

                value={text}

                onChange={(e) =>

                  setText(

                    e.target.value

                  )

                }

                placeholder="Write comment"

              />

              <button

                onClick={save}

              >

                Save

              </button>

            </div>

          )

        }

      </div>

      <Handle

        type="source"

        position={Position.Right}

        style={{

          opacity: 0

        }}

      />

    </>

  );
}

export default CustomNode;