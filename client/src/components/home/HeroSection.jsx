import { motion } from 'framer-motion';
import { Braces, Code2, Download, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Typewriter from '../ui/Typewriter';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { assetUrl } from '../../services/api';

const stats = [
  { value: '10+', label: 'Projects Completed' },
  { value: '3+', label: 'Technologies Mastered' },
  { value: '2+', label: 'Years of Learning' },
  { value: '100%', label: 'Dedication' },
];

export default function HeroSection({ profile }) {
  return (
    <section className="hero" id="home">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="hero__hello">Hello, I&apos;m</p>
            <h1 className="hero__name">{profile.name || 'Kehmish Khan'}</h1>
            <p className="hero__role">
              <Typewriter words={profile.typingSkills?.length ? profile.typingSkills : [profile.title]} />
            </p>
            <p className="hero__intro">{profile.bio}</p>
            <div className="hero__cta">
              <Link className="btn btn--primary" to="/#projects">
                View My Work
              </Link>
              <a className="btn btn--outline" href={profile.resumeUrl || '/resume.pdf'} download>
                <Download size={16} /> Download Resume
              </a>
            </div>
            <div className="hero__social">
              {profile.social?.github && (
                <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GithubIcon size={18} />
                </a>
              )}
              {profile.social?.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon size={18} />
                </a>
              )}
              {profile.social?.email && (
                <a href={`mailto:${profile.social.email}`} aria-label="Email">
                  <Mail size={18} />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75 }}
          >
            <div className="hero__orbit">
              <div className="hero__ring" />
              <div className="hero__avatar">
                {profile.avatar ? (
                  <img src={assetUrl(profile.avatar)} alt={profile.name} />
                ) : (
                  <div className="hero__placeholder">KK</div>
                )}
              </div>
              <span className="hero__float hero__float--code">
                <Braces size={22} />
              </span>
              <span className="hero__float hero__float--js">
                <Code2 size={20} />
                <small>JS</small>
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
