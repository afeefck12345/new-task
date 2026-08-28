import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar mb-4">
      <div className="container page-container">
        <NavLink className="navbar-brand" to="/">
          <i className="bi bi-people-fill"></i> Users Management
        </NavLink>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/" end>
            <i className="bi bi-list-ul"></i> Users
          </NavLink>
          <NavLink className="nav-link" to="/users/add">
            <i className="bi bi-person-plus-fill"></i> Add User
          </NavLink>
          <NavLink className="nav-link" to="/reports">
            <i className="bi bi-bar-chart-fill"></i> Reports
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
