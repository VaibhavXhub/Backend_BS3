import { useState, type FormEvent } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState(false)

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    

    try {
      const response = await fetch("http://localhost:3000/api/v1/auth/login", {
        method: "POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      const data = await response.json();
      if(data)
      {
        setLogin(true);
      }
      const {token,user} = data;

      localStorage.setItem("token",token);
      localStorage.setItem("user",JSON.stringify(user))

      if (response.ok) {
        console.log(data);
        return;
      }
    } catch (error:unknown) {
        console.log(error)
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
      {login && <h3 style={{color:"green"}}> Login Success !</h3>}
    </div>
  );
}

export default Login;
