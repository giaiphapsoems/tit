import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PlusCircle, Package } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  return (
    <header>
      <div className="container header-content">
        <Link to="/" className="logo">
          <Package size={28} />
          ToyGallery
        </Link>
        <nav>
          {location.pathname !== '/add' && (
            <Link to="/add" className="btn btn-primary">
              <PlusCircle size={18} />
              Add New Toy
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
