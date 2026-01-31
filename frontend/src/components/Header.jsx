import { Link, useLocation } from 'react-router-dom';
import { Search, Leaf, Plus } from 'lucide-react';

function Header() {
  const location = useLocation();
  const isEditorPage = location.pathname.startsWith('/editor');

  return (
    <header className={`header ${isEditorPage ? 'header-minimal' : ''}`}>
      <div className="header-content">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <Leaf size={20} />
          </div>
          <div>
            <div className="logo-text">MindCraft</div>
            <div className="logo-subtitle">Homework Studio</div>
          </div>
        </Link>

        {!isEditorPage && (
          <>
            <div className="search-bar">
              <div className="search-wrapper">
                <Search size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search templates, worksheets, modules..."
                />
              </div>
            </div>

            <div className="header-actions">
              <Link to="/templates" className="marketplace-link">
                Browse Templates
              </Link>
              <a href="#marketplace" className="marketplace-link">
                Marketplace
              </a>
              <Link to="/templates" className="btn btn-primary">
                <Plus size={18} />
                New Worksheet
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
