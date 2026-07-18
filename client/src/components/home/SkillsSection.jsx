import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { skillsApi } from '../../services/api';

const filters = ['All', 'Frontend', 'Backend', 'Programming', 'Tools', 'Automation', 'Database'];

export default function SkillsSection() {
  const [skills, setSkills] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    skillsApi
      .list()
      .then((res) => setSkills(res.data.skills || []))
      .catch(() => setSkills([]));
  }, []);

  const visible = useMemo(() => {
    if (filter === 'All') return skills;
    return skills.filter((s) => s.category === filter);
  }, [skills, filter]);

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Skills</p>
          <h2 className="page-title">My Skills</h2>
          <p className="lead center-lead">Tools and languages I use to build and ship.</p>
        </div>

        <div className="filter-row center-row">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`chip ${filter === f ? 'is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="skills-bars">
          {visible.map((skill, i) => (
            <motion.div
              key={skill._id}
              className="skill-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.04 }}
            >
              <div className="skill-item__top">
                <span className="skill-item__badge">{skill.name.slice(0, 2).toUpperCase()}</span>
                <div className="skill-row">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-bar__fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
