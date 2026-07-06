import Navbar from "../components/Navbar";

function Login() {
  return (
    <>
      <Navbar />

      <div style={{ width: "400px", margin: "40px auto" }}>
        <h2>Login</h2>

        <input type="email" placeholder="Email" /><br /><br />

        <input type="password" placeholder="Password" /><br /><br />

        <button>Login</button>
      </div>
    </>
  );
}

export default Login;
