import { Link } from 'react-router-dom';
import './Sidebar.css';


function Sidebar() {
return (
<div className='sidebar'>
<h2>Smart Billing</h2>
<Link to='/'>Dashboard</Link>
<Link to='/billing'>Billing</Link>
<Link to='/customers'>Customers</Link>
<Link to='/reports'>Reports</Link>
<Link to='/settings'>Settings</Link>
</div>
);
}


export default Sidebar;