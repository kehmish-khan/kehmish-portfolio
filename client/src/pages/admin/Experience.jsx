import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { experienceApi } from '../../services/api';

const empty = { title: '', description: '', technologies: '', duration: '' };

export default function AdminExperience() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => experienceApi.list().then((res) => setItems(res.data.experiences));
  useEffect(() => {
    load().catch(() => toast.error('Failed to load experience'));
  }, []);

  const reset = () => {
    setForm(empty);
    setEditId(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await experienceApi.update(editId, form);
      else await experienceApi.create(form);
      toast.success(editId ? 'Updated' : 'Created');
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete experience?')) return;
    await experienceApi.remove(id);
    toast.success('Deleted');
    load();
  };

  return (
    <div className="admin-page">
      <h1>Experience</h1>
      <form className="form admin-form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            Title
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            Duration
            <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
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
          Technologies (comma separated)
          <input
            value={form.technologies}
            onChange={(e) => setForm({ ...form, technologies: e.target.value })}
          />
        </label>
        <div className="form-actions">
          <button className="btn btn--primary" type="submit">
            {editId ? 'Update' : 'Add'} experience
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
              <th>Duration</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.duration}</td>
                <td className="table-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(item._id);
                      setForm({
                        title: item.title,
                        description: item.description,
                        duration: item.duration || '',
                        technologies: (item.technologies || []).join(', '),
                      });
                    }}
                  >
                    Edit
                  </button>
                  <button type="button" className="danger" onClick={() => onDelete(item._id)}>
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
