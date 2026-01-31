import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { templates, filters } from '../data/dummyData';

function Templates() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTemplates = activeFilter === 'all'
    ? templates.slice(0, 4)
    : templates.filter(t => t.category === activeFilter).slice(0, 4);

  return (
    <section className="templates-section">
      <h2>Browse Templates</h2>
      <p className="templates-subtitle">
        Start with a professionally designed template and customize it for your clients
      </p>

      <div className="filter-pills">
        {filters.slice(0, 5).map(filter => (
          <button
            key={filter.id}
            className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>

      <p className="templates-label">Browse all available templates</p>

      <div className="templates-grid">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            className="template-card"
            onClick={() => navigate(`/templates`)}
            style={{ cursor: 'pointer' }}
          >
            <div className="template-preview">
              <span className={`template-badge ${template.badgeType}`}>
                {template.badge}
              </span>
              {template.ageLabel && (
                <span className="template-age">{template.ageLabel}</span>
              )}
              <FileText size={32} color="#ccc" />
            </div>
            <div className="template-content">
              <h3 className="template-title">{template.title}</h3>
              <p className="template-description">{template.description}</p>
              <div className="template-tags">
                {template.tags.map((tag, i) => (
                  <span key={i} className="template-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/templates')}
        >
          View All Templates
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default Templates;
