import { useOutletContext } from 'react-router-dom';
import { PageSkeleton } from '../components/ui/Skeleton';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import ExperienceSection from '../components/home/ExperienceSection';
import SkillsSection from '../components/home/SkillsSection';
import ProjectsSection from '../components/home/ProjectsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  const { profile } = useOutletContext();

  if (!profile) return <PageSkeleton />;

  return (
    <>
      <HeroSection profile={profile} />
      <AboutSection profile={profile} />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection profile={profile} />
    </>
  );
}
