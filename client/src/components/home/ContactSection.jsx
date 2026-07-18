import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { contactApi } from '../../services/api';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

const initial = { name: '', email: '', subject: '', message: '', website: '' };

export default function ContactSection({ profile }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const social = profile?.social || {};

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactApi.send(form);
      toast.success('Message sent. Thanks for reaching out!');
      setForm(initial);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section section--soft" id="contact">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Contact</p>
          <h2 className="page-title">Let&apos;s Connect</h2>
          <p className="lead center-lead">Have a role, collab, or idea? Send a message.</p>
        </div>

        <div className="contact-layout">
          <motion.form
            className="form contact-panel"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <label>
              Your Name
              <input name="name" placeholder="John Doe" value={form.name} onChange={onChange} required />
            </label>
            <label>
              Your Email
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={onChange}
                required
              />
            </label>
            <label>
              Subject
              <input
                name="subject"
                placeholder="Project inquiry"
                value={form.subject}
                onChange={onChange}
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={onChange}
                required
              />
            </label>
            <input
              className="hp"
              tabIndex={-1}
              autoComplete="off"
              name="website"
              value={form.website}
              onChange={onChange}
              aria-hidden="true"
            />
            <button className="btn btn--primary" type="submit" disabled={loading}>
              <Send size={16} /> {loading ? 'Sending…' : 'Send Message'}
            </button>
          </motion.form>

          <motion.aside
            className="contact-info"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="contact-info__item">
              <span className="contact-info__icon">
                <Mail size={18} />
              </span>
              <div>
                <strong>Email</strong>
                <p>{social.email || 'hello@kehmish.dev'}</p>
              </div>
            </div>
            <div className="contact-info__item">
              <span className="contact-info__icon">
                <Phone size={18} />
              </span>
              <div>
                <strong>Phone</strong>
                <p>Available on request</p>
              </div>
            </div>
            <div className="contact-info__item">
              <span className="contact-info__icon">
                <MapPin size={18} />
              </span>
              <div>
                <strong>Location</strong>
                <p>Remote / Worldwide</p>
              </div>
            </div>

            <div className="contact-connect">
              <h3>Connect</h3>
              <div className="hero__social">
                {social.github && (
                  <a href={social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GithubIcon size={18} />
                  </a>
                )}
                {social.linkedin && (
                  <a href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <LinkedinIcon size={18} />
                  </a>
                )}
                {social.email && (
                  <a href={`mailto:${social.email}`} aria-label="Email">
                    <Mail size={18} />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
