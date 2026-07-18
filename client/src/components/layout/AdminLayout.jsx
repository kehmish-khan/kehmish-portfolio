import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const links = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquare },
  { to: '/admin/profile', label: 'Profile', icon: UserRound },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <div className="admin__brand">
          <span>Admin</span>
          <small>{user?.name}</small>
        </div>
        <nav className="admin__nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="btn btn--ghost admin__logout" onClick={onLogout}>
          <LogOut size={16} /> Logout
        </button>
      </aside>
      <div className="admin__main">
        <Outlet />
      </div>
    </div>
  );
}
