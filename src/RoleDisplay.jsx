import React from "react";

function RoleDisplay({ permissions }) {
  return (
    <div className="permissions">
      <h3>Permissions</h3>
      <ul>
        {permissions.map((perm, index) => (
          <li key={index}>{perm}</li>
        ))}
      </ul>
    </div>
  );
}

export default RoleDisplay;
