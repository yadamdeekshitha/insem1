import React, { useState } from "react";
import "./App.css";
import UserInfo from "./UserInfo";
import RoleDisplay from "./RoleDisplay";

function App() {
  const [user, setUser] = useState({
    name: "Ram",
    role: "Viewer",
    permissions: ["Read Content"]
  });

  const changeRole = (newRole) => {
    let permissions = [];

    if (newRole === "Admin") {
      permissions = ["Read", "Write", "Delete"];
    } else if (newRole === "Editor") {
      permissions = ["Read", "Write"];
    } else {
      permissions = ["Read"];
    }

    setUser({
      ...user,
      role: newRole,
      permissions: permissions
    });
  };

  return (
    <div className="container">
      <h2>User Role Management Panel</h2>
      <UserInfo name={user.name} role={user.role} />
      <RoleDisplay permissions={user.permissions} />

      <div>
        <button onClick={() => changeRole("Admin")}>Admin</button>
        <button onClick={() => changeRole("Editor")}>Editor</button>
        <button onClick={() => changeRole("Viewer")}>Viewer</button>
      </div>
    </div>
  );
}

export default App;
