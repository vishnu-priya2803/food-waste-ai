import useAuth from "../../hooks/useAuth";

function Login() {

    const { login } = useAuth();

    return (

        <div>

            <h2>Login Page</h2>

        </div>

    );

}

export default Login;