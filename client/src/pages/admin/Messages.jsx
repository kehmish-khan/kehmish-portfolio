import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { contactApi } from '../../services/api';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);

  const load = () => contactApi.list().then((res) => setMessages(res.data.messages));
  useEffect(() => {
    load().catch(() => toast.error('Failed to load messages'));
  }, []);

  const markRead = async (id) => {
    await contactApi.markRead(id);
    toast.success('Marked as read');
    load();
  };

  const onDelete = async (id) => {
    if (!window.confirm('Delete message?')) return;
    await contactApi.remove(id);
    toast.success('Deleted');
    load();
  };

  return (
    <div className="admin-page">
      <h1>Messages</h1>
      <div className="messages-list">
        {messages.map((m) => (
          <article key={m._id} className={`message-card ${m.status}`}>
            <div className="message-card__top">
              <div>
                <strong>{m.subject}</strong>
                <p>
                  {m.name} · {m.email}
                </p>
              </div>
              <span className="badge">{m.status}</span>
            </div>
            <p>{m.message}</p>
            <div className="table-actions">
              {m.status === 'unread' && (
                <button type="button" onClick={() => markRead(m._id)}>
                  Mark read
                </button>
              )}
              <button type="button" className="danger" onClick={() => onDelete(m._id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        {!messages.length && <p className="empty">No messages yet.</p>}
      </div>
    </div>
  );
}
