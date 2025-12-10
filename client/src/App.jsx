import { useState } from "react";

function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Simple validation function
  const validateForm = () => {
    if (!form.name.trim()) {
      return "Name is required";
    }

    if (!form.email.includes("@") || !form.email.includes(".")) {
      return "Enter a valid email address";
    }

    if (form.password.length < 5) {
      return "Password must be at least 5 characters";
    }

    return null; // No errors
  };

  const register = async () => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      setMessage("");
      return;
    }

    setError(""); // Clear errors

    const response = await fetch("http://localhost:4000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    setMessage(data.message);
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Registration Form with Validation</h2>

      <input
        name="name"
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br /><br />

      <input
        name="email"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <br /><br />

      <button onClick={register}>Register</button>

      {/* Error message in red */}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {/* Success message in green */}
      {message && <h3 style={{ color: "green" }}>{message}</h3>}
    </div>
  );
}

export default App;
