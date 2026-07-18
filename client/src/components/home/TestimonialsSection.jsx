import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Kehmish delivers clean MERN apps and thinks beyond the UI — auth, APIs, and admin tools all feel intentional.',
    name: 'Project Collaborator',
    role: 'Full-stack peer',
    initials: 'PC',
  },
  {
    quote:
      'The n8n workflows and API integrations saved hours of manual work. Clear communication and solid execution.',
    name: 'Automation Client',
    role: 'Operations lead',
    initials: 'AC',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="page-title">What People Say</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Quote className="testimonial-card__icon" size={28} />
              <p>{t.quote}</p>
              <footer>
                <span className="testimonial-card__avatar">{t.initials}</span>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
