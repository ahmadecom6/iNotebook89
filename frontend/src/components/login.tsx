import { useState } from "react";
import { useHistory } from "react-router-dom";

interface Credentials {
  email: string;
  password: string;
}

interface LoginResponse {
  success?: boolean;
  authtoken?: string;
  error?: string;
}

function Login() {
  const history = useHistory();

  const [credentials, setCredentials] = useState<Credentials>({
    email: "",
    password: "",
  });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        }
      );

      const json: LoginResponse = await response.json();

      console.log("Status:", response.status);
      console.log("Response:", json);

      if (json.success) {
        localStorage.setItem("token", json.authtoken || "");

        alert("Login Successful");

        history.push("/");
      } else {
        alert(json.error || "Invalid Credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Login to Continue</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label
            htmlFor="email"
            className="form-label"
          >
            Email Address
          </label>

          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={credentials.email}
            onChange={onChange}
            required
          />

          <div className="form-text">
            We'll never share your email with anyone else.
          </div>
        </div>

        <div className="mb-3">
          <label
            htmlFor="password"
            className="form-label"
          >
            Password
          </label>

          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={credentials.password}
            onChange={onChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;