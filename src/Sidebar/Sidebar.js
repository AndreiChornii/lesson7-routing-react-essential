import './Sidebar.css';
import { NavLink } from 'react-router-dom';

function Sidebar(){
    return(
        <div className="Sidebar">
            <nav>
                <ul>
                    <li>
                        <NavLink to="about">Про нас</NavLink>
                    </li>
                    <li>
                        <NavLink to="services">Послуги</NavLink>
                    </li>
                    <li> 
                        <NavLink to="cases">Топ-кейси</NavLink>
                    </li>   
                    <li> 
                        <NavLink to="users">Users</NavLink>
                    </li>   
                </ul>
            </nav>
        </div>
    );
}

export default Sidebar;