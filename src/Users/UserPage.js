import { Link, useLoaderData } from  "react-router-dom";
import '../Main.css';

export default function UserPage(){
    const user = useLoaderData();
    console.log(user);
    return (
        <div className="Main user-page">
            <div>
                <div>
                    <Link to="/users">Back</Link>
                </div>
                <h2>username: {user.username}</h2>
                <h2>user: {user.name}</h2>
                <h2>email: {user.email}</h2>
                <h2>city: {user.address.city}</h2>
            </div>
        </div>
    );
}