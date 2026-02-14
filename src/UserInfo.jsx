import React from "react";

function UserInfo({ name, role }) {
  return (
    <div className="user-info">
      <h3>User Information</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Role:</strong> {role}</p>
    </div>
  );
}

export default UserInfo;
