import { useLocation, matchPath } from 'react-router-dom';

const PAGE_META = [
  { pattern: '/', title: 'Users', subtitle: "Manage your organization's users" },
  { pattern: '/users/add', title: 'Add User', subtitle: 'Create a new user record' },
  { pattern: '/users/:id', title: 'User Details', subtitle: 'View user information' },
  { pattern: '/users/:id/edit', title: 'Edit User', subtitle: 'Update user record' },
  { pattern: '/reports', title: 'Reports', subtitle: 'Overview of your user base' },
];

const getPageMeta = (pathname) => {
  const match = PAGE_META.find((p) => matchPath({ path: p.pattern, end: true }, pathname));
  return match || { title: 'UserHub', subtitle: '' };
};

const Topbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const { title, subtitle } = getPageMeta(location.pathname);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar} aria-label="Toggle menu">
          <i className="bi bi-list"></i>
        </button>
        <div>
          <div className="topbar-title">{title}</div>
          {subtitle && <div className="topbar-subtitle">{subtitle}</div>}
        </div>
      </div>
      <div className="topbar-right">
        <div className="topbar-avatar" title="Admin">A</div>
      </div>
    </header>
  );
};

export default Topbar;
