import useAuth from "../../hooks/useAuth";

function Profile() {

    const { user } = useAuth();

    return (

        <div>

            <h2>My Profile</h2>

            <h3>{user?.name}</h3>

            <p>{user?.email}</p>

            <p>{user?.role}</p>

        </div>

    );

}

export default Profile;