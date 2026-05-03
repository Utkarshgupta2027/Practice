import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // 🔹 GET USERS
  useEffect(() => {
    fetch("http://localhost:8080/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []); // ❗ must be []

  // 🔹 ADD USER
  const addUser = async (e) => {
    e.preventDefault(); // ❗ fixed spelling

    const res = await fetch("http://localhost:8080/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    const newUser = await res.json();
    setUsers([...users, newUser]);
    setName("");
  };

  // 🔹 DELETE USER
  const deleteUser = async (id) => {
    await fetch(`http://localhost:8080/api/users/${id}`, {
      method: "DELETE",
    });

    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      {/* 🔹 FORM */}
      <form onSubmit={addUser}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter user name"
          required
        />
        <button type="submit">Add User</button>
      </form>

      {/* 🔹 LIST */}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;