import { Link } from "react-router-dom";
import "../Styles/Navbar.css";

function Navbar(){

    return(
        <nav className="navbar">

            <h2 className="logo">Habit Tracker</h2>

            <ul className="nav-links">

              <li><Link to="/">Home</Link></li>

                <li><Link to="/add">Add Habit</Link></li>

                <li><Link to="/list">Habit List</Link></li>

                <li><Link to="/update">Update Habit</Link></li>

                <li><Link to="/delete">Delete Habit</Link></li>

              

            </ul>

        </nav>
    )
}

export default Navbar;