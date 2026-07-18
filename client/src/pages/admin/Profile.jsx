import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { assetUrl, profileApi } from '../../services/api';

export default function AdminProfile() {
  const [form, setForm] = useState(null);
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    profileApi
      .get()
      .then((res) => {
        const p = res.data.profile;
        setForm({
          name: p.name || '',
          title: p.title || '',
          bio: p.bio || '',
          about: p.about || '',
          education: p.education || '',
          goals: p.goals || '',
          learning: (p.learning || []).join(', '),
          typingSkills: (p.typingSkills || []).join(', '),
          resumeUrl: p.resumeUrl || '',
          github: p.social?.github || '',
          linkedin: p.social?.linkedin || '',
          twitter: p.social?.twitter || '',
          email: p.social?.email || '',
          avatar: p.avatar || '',
          timeline: JSON.stringify(p.timeline || [], null, 2),
        });
      })
      .catch(() => toast.error('Failed to load profile'));
  }, []);

  if (!form) return <div className="admin-page">Loading…</div>;

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    [
      'name',
      'title',
      'bio',
      'about',
      'education',
      'goals',
      'learning',
      'typingSkills',
      'resumeUrl',
      'timeline',
    ].forEach((k) => fd.append(k, form[k]));
    fd.append(
      'social',
      JSON.stringify({
        github: form.github,
        linkedin: form.linkedin,
        twitter: form.twitter,
        email: form.email,
      })
    );
    if (avatar) fd.append('avatar', avatar);

    try {
      const { data } = await profileApi.update(fd);
      toast.success('Profile updated');
      setForm((f) => ({ ...f, avatar: data.profile.avatar }));
      setAvatar(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="admin-page">
      <h1>Profile</h1>
      <form className="form admin-form" onSubmit={onSubmit}>
        <div className="profile-preview">
          {form.avatar ? (
            <img src={assetUrl(form.avatar)} alt="Avatar" />
          ) : (
            <div className="hero__placeholder small">KK</div>
          )}
          <label>
            Profile image
            <input type="file" accept="image/*" onChange={(e) => setAvatar(e.target.files?.[0] || null)} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Name
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            Title
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </label>
        </div>
        <label>
          Short intro
          <textarea rows={2} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </label>
        <label>
          About
          <textarea rows={4} value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} />
        </label>
        <div className="form-row">
          <label>
            Education
            <textarea
              rows={2}
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
            />
          </label>
          <label>
            Goals
            <textarea rows={2} value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })} />
          </label>
        </div>
        <label>
          Learning (comma separated)
          <input value={form.learning} onChange={(e) => setForm({ ...form, learning: e.target.value })} />
        </label>
        <label>
          Typing skills (comma separated)
          <input
            value={form.typingSkills}
            onChange={(e) => setForm({ ...form, typingSkills: e.target.value })}
          />
        </label>
        <label>
          Resume URL
          <input value={form.resumeUrl} onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })} />
        </label>
        <div className="form-row">
          <label>
            GitHub
            <input value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} />
          </label>
          <label>
            LinkedIn
            <input value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Twitter
            <input value={form.twitter} onChange={(e) => setForm({ ...form, twitter: e.target.value })} />
          </label>
          <label>
            Email
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
        </div>
        <label>
          Timeline (JSON array)
          <textarea
            rows={8}
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
          />
        </label>
        <button className="btn btn--primary" type="submit">
          Save profile
        </button>
      </form>
    </div>
  );
}
