import { useOutletContext } from 'react-router-dom';
import { PageSkeleton } from '../components/ui/Skeleton';
import ContactSection from '../components/home/ContactSection';

export default function Contact() {
  const { profile } = useOutletContext();
  if (!profile) return <PageSkeleton />;
  return <ContactSection profile={profile} />;
}
