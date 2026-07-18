import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl, projectsApi } from '../../services/api';
import { GithubIcon } from '../ui/SocialIcons';

const filters = ['All', 'MERN', 'Automation', 'Java', 'C++'];

export default function ProjectsSection({ limit = 6, showViewAll = true, search = '' }) {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const params = {};
    if (category !== 'All') params.category = category;
    if (search.trim()) params.search = search.trim();
    const t = setTimeout(() => {
      projectsApi
        .list(params)
        .then((res) => setProjects(res.data.projects || []))
        .catch(() => setProjects([]));
    }, search ? 200 : 0);
    return () => clearTimeout(t);
  }, [category, search]);

  const list = limit > 0 ? projects.slice(0, limit) : projects;

  return (
    <section className="section section--soft" id="projects">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Portfolio</p>
          <h2 className="page-title">Things I&apos;ve Built</h2>
          <p className="lead center-lead">Selected projects across MERN, automation, Java, and C++.</p>
        </div>

        <div className="filter-row center-row">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`chip ${category === f ? 'is-active' : ''}`}
              onClick={() => setCategory(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid projects-grid--3">
          {list.map((p, i) => (
            <motion.article
              key={p._id}
              className="project-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="project-card__media">
                {p.imageUrl ? (
                  <img src={assetUrl(p.imageUrl)} alt={p.title} />
                ) : (
                  <div className="project-card__fallback">{p.category}</div>
                )}
                {p.featured && <span className="featured-tag">Featured</span>}
              </div>
              <div className="project-card__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tag-row">
                  {(p.techStack || []).slice(0, 4).map((t) => (
                    <span key={t} className="tag tag--box">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-card__links">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noreferrer">
                      <GithubIcon size={15} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {showViewAll && (
          <div className="section-cta">
            <Link className="btn btn--primary btn--wide" to="/projects">
              View All Projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
