import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

export default function Footer({ profile }) {
  const social = profile?.social || {};
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__tagline">I love turning caffeine into code.</p>
      <div className="container footer__grid">
        <div className="footer__brand-block">
          <p className="footer__brand">
            KK<span>.</span>
          </p>
          <p className="footer__tag">
            {profile?.title || 'MERN Stack Developer | AI Student | Automation Builder'}
          </p>
          <div className="footer__social">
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

        <div>
          <h4>Quick Links</h4>
          <div className="footer__col">
            <Link to="/#home">Home</Link>
            <Link to="/#about">About</Link>
            <Link to="/#skills">Skills</Link>
            <Link to="/#projects">Projects</Link>
          </div>
        </div>

        <div>
          <h4>Focus Areas</h4>
          <div className="footer__col">
            <Link to="/#experience">n8n Automation</Link>
            <Link to="/#experience">Web Development</Link>
            <Link to="/#experience">C++ & Java</Link>
            <Link to="/#contact">Hire Me</Link>
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <div className="footer__col footer__contact">
            {social.email && (
              <span>
                <Mail size={14} /> {social.email}
              </span>
            )}
            <span>
              <Phone size={14} /> Available for projects
            </span>
            <span>
              <MapPin size={14} /> Remote / Worldwide
            </span>
          </div>
        </div>
      </div>
      <p className="footer__copy">© {year} Kehmish Khan. Built with MERN.</p>
    </footer>
  );
}
