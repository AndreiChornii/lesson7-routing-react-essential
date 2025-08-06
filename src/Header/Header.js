import './Header.css';
import { Link } from 'react-router-dom';

function Header(){
    return(
        <div className="Header">
            <Link to="/">
                <h1>SOM law company</h1>
                <h3>Your security is our deal</h3>
            </Link>
        </div>
    )
}

export default Header;