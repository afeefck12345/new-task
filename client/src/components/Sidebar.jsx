import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Users', icon: 'bi-people-fill', end: true },
  { to: '/users/add', label: 'Add User', icon: 'bi-person-plus-fill' },
  { to: '/reports', label: 'Reports', icon: 'bi-bar-chart-fill' },
];

const Sidebar = ({ open, onNavigate }) => {
  return (
    <>
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">
            <i className="bi bi-hexagon-fill"></i>
          </span>
          <span className="sidebar-brand-text">UserHub</span>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">Main</div>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-avatar">A</div>
          <div className="sidebar-footer-text">
            <div className="sidebar-footer-name">Admin</div>
            <div className="sidebar-footer-role">Administrator</div>
          </div>
        </div>
      </aside>
      {open && <div className="sidebar-backdrop" onClick={onNavigate}></div>}
    </>
  );
};

export default Sidebar;
