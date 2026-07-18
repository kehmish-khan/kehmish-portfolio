import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { projectsApi } from '../../services/api';

const empty = {
  title: '',
  description: '',
  techStack: '',
  category: 'MERN',
  githubUrl: '',
  liveUrl: '',
  featured: false,
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const load = () => projectsApi.list().then((res) => setProjects(res.data.projects));

  useEffect(() => {
    load().catch(() => toast.error('Failed to load projects'));
  }, []);

  const reset = () => {
    setForm(empty);
    setImage(null);
    setEditId(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, typeof v === 'boolean' ? String(v) : v));
    if (image) fd.append('image', image);
    try {
      if (editId) await projectsApi.update(editId, fd);
      else await projectsApi.create(fd);
      toast.success(editId ? 'Project updated' : 'Project created');
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const onEdit = (p) => {
    setEditId(p._id);
    setForm({
      title: p.title,
      description: p.description,
      techStack: (p.techStack || []).join(', '),
      category: p.category,
      githubUrl: p.githubUrl || '',
      liveUrl: p.liveUrl || '',
      featured: !!p.featured,
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectsApi.remove(id);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="admin-page">
      <h1>Projects</h1>
      <form className="form admin-form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            Title
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['MERN', 'Automation', 'Java', 'C++', 'Other'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Description
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </label>
        <label>
          Tech stack (comma separated)
          <input
            value={form.techStack}
            onChange={(e) => setForm({ ...form, techStack: e.target.value })}
          />
        </label>
        <div className="form-row">
          <label>
            GitHub URL
            <input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
          </label>
          <label>
            Live URL
            <input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Image
            <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Featured
          </label>
        </div>
        <div className="form-actions">
          <button className="btn btn--primary" type="submit">
            {editId ? 'Update' : 'Create'} project
          </button>
          {editId && (
            <button className="btn btn--ghost" type="button" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Featured</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{p.featured ? 'Yes' : 'No'}</td>
                <td className="table-actions">
                  <button type="button" onClick={() => onEdit(p)}>
                    Edit
                  </button>
                  <button type="button" className="danger" onClick={() => onDelete(p._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
