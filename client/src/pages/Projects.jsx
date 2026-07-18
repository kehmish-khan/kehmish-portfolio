import { useState } from 'react';
import { Search } from 'lucide-react';
import ProjectsSection from '../components/home/ProjectsSection';

export default function Projects() {
  const [search, setSearch] = useState('');

  return (
    <>
      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <label className="search-field search-field--page">
            <Search size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
            />
          </label>
        </div>
      </div>
      <ProjectsSection limit={0} showViewAll={false} search={search} />
    </>
  );
}
