import { Link } from "react-router-dom";
import '../Main.css';

export default function Users(){
return (
    <div className="Main">
        <h1>USERS</h1>
        <ul>
            <li><Link to="/users/Bret">Bret</Link></li>
            <li><Link to="/users/Antonette">Antonette</Link></li>
            <li><Link to="/users/Samantha">Samantha</Link></li>
        </ul>
    </div>
)
}