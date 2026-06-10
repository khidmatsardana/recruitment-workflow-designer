function Sidebar({ addNode }) {
  return (
    <div className="sidebar">
      <h2>Recruitment Workflow</h2>

      <button onClick={() => addNode("HR Screening")}>
        HR Screening
      </button>

      <br /><br />

      <button onClick={() => addNode("Technical Interview")}>
        Technical Interview
      </button>

      <br /><br />

      <button onClick={() => addNode("Manager Round")}>
        Manager Round
      </button>

      <br /><br />

      <button onClick={() => addNode("Offer Letter")}>
        Offer Letter
      </button>

      <br /><br />

      <button onClick={() => addNode("Document Verification")}>
        Document Verification
      </button>

      <br /><br />

      <button onClick={() => addNode("Joining")}>
        Joining
      </button>

      <br /><br />

      <button onClick={() => addNode("Rejected")}>
        Rejected
      </button>

      <br /><br />

      <button onClick={() => addNode("End")}>
        End
      </button>
    </div>
  );
}

export default Sidebar;