import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Boxes, Braces, Code2, Cpu, Workflow } from 'lucide-react';
import { experienceApi } from '../../services/api';

const icons = [Workflow, Code2, Cpu, Braces, Boxes];

export default function ExperienceSection() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    experienceApi
      .list()
      .then((res) => setItems(res.data.experiences || []))
      .catch(() => setItems([]));
  }, []);

  return (
    <section className="section section--soft" id="experience">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Services</p>
          <h2 className="page-title">Areas of Experience</h2>
          <p className="lead center-lead">Domains where I build depth and ship useful work.</p>
        </div>

        <div className="exp-rail">
          {items.map((exp, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.article
                key={exp._id}
                className="exp-tile"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <span className="exp-tile__icon">
                  <Icon size={28} />
                </span>
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
