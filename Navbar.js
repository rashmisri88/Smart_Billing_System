import { Link } from 'react-router-dom';


export default function Navbar() {
return (
<nav className="navbar">
<h2>SmartBilling</h2>
<div>
<Link to="/">Dashboard</Link>
<Link to="/billing">Billing</Link>
<Link to="/reports">Reports</Link>
</div>
</nav>
);
}