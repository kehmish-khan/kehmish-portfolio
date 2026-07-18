import { motion } from 'framer-motion';
import { Download, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react';
import { assetUrl } from '../../services/api';

export default function AboutSection({ profile }) {
  const facts = [
    { icon: GraduationCap, label: 'Education', value: profile.education },
    { icon: Sparkles, label: 'Focus', value: profile.goals },
    { icon: MapPin, label: 'Location', value: 'Remote / Worldwide' },
    { icon: Mail, label: 'Email', value: profile.social?.email || 'hello@kehmish.dev' },
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">About Me</p>
          <h2 className="page-title">Get to know me</h2>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="about-lead">{profile.about}</p>
            <ul className="about-facts">
              {facts.map(({ icon: Icon, label, value }) => (
                <li key={label}>
                  <span className="about-facts__icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <strong>{label}</strong>
                    <p>{value}</p>
                  </div>
                </li>
              ))}
            </ul>
            {(profile.learning || []).length > 0 && (
              <div className="tag-row" style={{ marginBottom: '1.25rem' }}>
                {profile.learning.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            )}
            <a className="btn btn--primary" href={profile.resumeUrl || '/resume.pdf'} download>
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div
            className="about-photo"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {profile.avatar ? (
              <img src={assetUrl(profile.avatar)} alt={profile.name} />
            ) : (
              <div className="about-photo__fallback">KK</div>
            )}
            <span className="about-photo__sign">{profile.name || 'Kehmish Khan'}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
