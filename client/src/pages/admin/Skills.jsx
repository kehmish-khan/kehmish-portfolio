import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { skillsApi } from '../../services/api';

const empty = { name: '', category: 'Programming', level: 70 };

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => skillsApi.list().then((res) => setSkills(res.data.skills));
  useEffect(() => {
    load().catch(() => toast.error('Failed to load skills'));
  }, []);

  const reset = () => {
    setForm(empty);
    setEditId(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await skillsApi.update(editId, form);
      else await skillsApi.create(form);
      toast.success(editId ? 'Updated' : 'Created');
      reset();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete skill?')) return;
    await skillsApi.remove(id);
    toast.success('Deleted');
    load();
  };

  return (
    <div className="admin-page">
      <h1>Skills</h1>
      <form className="form admin-form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['Programming', 'Frontend', 'Backend', 'Database', 'Automation', 'Tools'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Level
            <input
              type="number"
              min={0}
              max={100}
              value={form.level}
              onChange={(e) => setForm({ ...form, level: Number(e.target.value) })}
            />
          </label>
        </div>
        <div className="form-actions">
          <button className="btn btn--primary" type="submit">
            {editId ? 'Update' : 'Add'} skill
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
              <th>Name</th>
              <th>Category</th>
              <th>Level</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.category}</td>
                <td>{s.level}%</td>
                <td className="table-actions">
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(s._id);
                      setForm({ name: s.name, category: s.category, level: s.level });
                    }}
                  >
                    Edit
                  </button>
                  <button type="button" className="danger" onClick={() => onDelete(s._id)}>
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
