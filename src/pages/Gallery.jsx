import React, { useContext } from 'react';
import { ToyContext } from '../context/ToyContext';
import ToyCard from '../components/ToyCard';
import { PackageOpen } from 'lucide-react';

const Gallery = () => {
  const { toys, deleteToy, loading } = useContext(ToyContext);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this toy?')) {
      deleteToy(id);
    }
  };

  return (
    <div className="container">
      <div className="page-header flex-between">
        <h2>Toy Gallery</h2>
        {!loading && <span style={{ color: 'var(--text-muted)' }}>{toys.length} item(s)</span>}
      </div>

      {loading ? (
        <div className="empty-state">
          <h3>Loading toys...</h3>
        </div>
      ) : toys.length === 0 ? (
        <div className="empty-state">
          <PackageOpen className="empty-state-icon" />
          <h3>No toys found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Get started by adding a new toy to your gallery!
          </p>
        </div>
      ) : (
        <div className="gallery-grid">
          {toys.map(toy => (
            <ToyCard key={toy.id} toy={toy} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
