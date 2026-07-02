import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ToyContext } from '../context/ToyContext';
import { ArrowLeft, Save } from 'lucide-react';

const ToyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toys, addToy, updateToy } = useContext(ToyContext);
  
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (isEditMode) {
      const toyToEdit = toys.find(t => t.id === id);
      if (toyToEdit) {
        setFormData({
          name: toyToEdit.name,
          price: toyToEdit.price,
          description: toyToEdit.description,
          imageUrl: toyToEdit.imageUrl || ''
        });
      } else {
        navigate('/'); // If toy not found, go back
      }
    }
  }, [id, toys, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (limit to ~2MB to avoid localStorage quota issues)
      if (file.size > 2 * 1024 * 1024) {
        alert("Image is too large. Please select an image under 2MB.");
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imageUrl: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // basic validation
    if (!formData.name.trim() || !formData.price) {
      alert("Name and Price are required.");
      return;
    }

    if (isEditMode) {
      updateToy(id, { ...formData, price: Number(formData.price) });
    } else {
      addToy({ ...formData, price: Number(formData.price) });
    }
    
    navigate('/');
  };

  return (
    <div className="container">
      <div className="page-header">
        <Link to="/" className="btn btn-outline" style={{ marginBottom: '1.5rem' }}>
          <ArrowLeft size={16} /> Back to Gallery
        </Link>
        <h2>{isEditMode ? 'Edit Toy' : 'Add New Toy'}</h2>
      </div>

      <div className="glass-panel">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Toy Name *</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              className="form-input" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Robot X-Alpha"
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="price">Price ($) *</label>
            <input 
              type="number" 
              id="price" 
              name="price" 
              step="0.01" 
              min="0"
              className="form-input" 
              value={formData.price} 
              onChange={handleChange} 
              placeholder="e.g. 45.99"
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Toy Image</label>
            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
              <input 
                type="url" 
                id="imageUrl" 
                name="imageUrl" 
                className="form-input" 
                value={formData.imageUrl} 
                onChange={handleChange} 
                placeholder="Paste Image URL here..."
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>OR</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="form-input"
                  style={{ padding: '0.5rem' }}
                />
              </div>
              {formData.imageUrl && (
                <div style={{ marginTop: '0.5rem' }}>
                  <img 
                    src={formData.imageUrl} 
                    alt="Preview" 
                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} 
                  />
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea 
              id="description" 
              name="description" 
              className="form-textarea" 
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Describe the toy..."
            ></textarea>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              {isEditMode ? 'Update Toy' : 'Save Toy'}
            </button>
            <Link to="/" className="btn btn-outline">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ToyForm;
