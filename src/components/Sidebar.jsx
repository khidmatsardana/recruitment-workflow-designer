import users from "../data/users";

function Sidebar({ loadUser }) {
  return (
    <div className="sidebar">
      <h3>Users</h3>

      {users.map((user) => (
        <button
          key={user.id}
          onClick={() => loadUser(user)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "8px",
            textAlign: "left",
            border: "1px solid #ddd",
            borderRadius: "4px",
            background: "white",
            cursor: "pointer"
          }}
        >
          {user.label}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;