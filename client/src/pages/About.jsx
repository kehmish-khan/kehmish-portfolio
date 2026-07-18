import { useOutletContext } from 'react-router-dom';
import { PageSkeleton } from '../components/ui/Skeleton';
import AboutSection from '../components/home/AboutSection';

export default function About() {
  const { profile } = useOutletContext();
  if (!profile) return <PageSkeleton />;
  return <AboutSection profile={profile} />;
}
