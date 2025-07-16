import React from "react";

const Challenge = ({ users }) => {
  if (!users || users.length === 0) {
    return <p>No users available.</p>; // Handle empty or undefined user array
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id || user.name}> {/* Use a unique key */}
            <td>{user.name}</td>
            <td>{user.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Challenge;
