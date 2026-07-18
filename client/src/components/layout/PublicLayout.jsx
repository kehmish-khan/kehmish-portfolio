import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { profileApi } from '../../services/api';

export default function PublicLayout() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    profileApi
      .get()
      .then((res) => setProfile(res.data.profile))
      .catch(() => setProfile(null));
  }, []);

  return (
    <div className="site">
      <Navbar />
      <main>
        <Outlet context={{ profile, setProfile }} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
