import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, MessageSquare, Sparkles, Briefcase } from 'lucide-react';
import { assetUrl, contactApi, experienceApi, projectsApi, skillsApi } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ projects: 0, skills: 0, experiences: 0, unread: 0 });
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    Promise.all([projectsApi.list(), skillsApi.list(), experienceApi.list(), contactApi.list()])
      .then(([p, s, e, m]) => {
        setStats({
          projects: p.data.projects.length,
          skills: s.data.skills.length,
          experiences: e.data.experiences.length,
          unread: m.data.messages.filter((x) => x.status === 'unread').length,
        });
        setProjects(p.data.projects.slice(0, 4));
        setMessages(m.data.messages.slice(0, 5));
      })
      .catch(() => {});
  }, []);

  const cards = [
    { label: 'Projects', value: stats.projects, to: '/admin/projects', icon: FolderKanban, tone: 'a' },
    { label: 'Skills', value: stats.skills, to: '/admin/skills', icon: Sparkles, tone: 'b' },
    { label: 'Experience', value: stats.experiences, to: '/admin/experience', icon: Briefcase, tone: 'c' },
    { label: 'Unread', value: stats.unread, to: '/admin/messages', icon: MessageSquare, tone: 'd' },
  ];

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>
      <p className="lead">Overview of your portfolio CMS.</p>

      <div className="stats-grid">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.label} to={c.to} className={`stat-card stat-card--${c.tone}`}>
              <span className="stat-card__icon">
                <Icon size={18} />
              </span>
              <span>{c.label}</span>
              <strong>{c.value}</strong>
            </Link>
          );
        })}
      </div>

      <div className="admin-panels">
        <section className="admin-panel">
          <div className="admin-panel__head">
            <h2>Recent Messages</h2>
            <Link to="/admin/messages">View all</Link>
          </div>
          <ul className="admin-list">
            {messages.map((m) => (
              <li key={m._id}>
                <span className="admin-list__avatar">{m.name?.slice(0, 1) || '?'}</span>
                <div>
                  <strong>{m.subject}</strong>
                  <p>
                    {m.name} · {m.status}
                  </p>
                </div>
              </li>
            ))}
            {!messages.length && <li className="empty">No messages yet.</li>}
          </ul>
        </section>

        <section className="admin-panel">
          <div className="admin-panel__head">
            <h2>Recent Projects</h2>
            <Link to="/admin/projects">Manage</Link>
          </div>
          <ul className="admin-list">
            {projects.map((p) => (
              <li key={p._id}>
                <span className="admin-list__thumb">
                  {p.imageUrl ? <img src={assetUrl(p.imageUrl)} alt="" /> : p.category?.slice(0, 2)}
                </span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.category}</p>
                </div>
              </li>
            ))}
            {!projects.length && <li className="empty">No projects yet.</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
