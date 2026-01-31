import {
  X,
  Download,
  Edit3,
  Star,
  Clock,
  Users,
  FileText,
  CheckSquare,
  Type,
  AlignLeft,
  Sliders
} from 'lucide-react';

function TemplatePreviewModal({ template, onClose, onCustomize, onDownload }) {
  // Render different section types in the preview
  const renderSection = (section, index) => {
    switch (section.type) {
      case 'header':
        return (
          <div key={index} className="preview-header">
            <h2>{section.content}</h2>
          </div>
        );
      case 'instruction':
        return (
          <div key={index} className="preview-instruction">
            <p>{section.content}</p>
          </div>
        );
      case 'input':
        return (
          <div key={index} className="preview-field">
            <label>{section.label}</label>
            <div className="preview-input"></div>
          </div>
        );
      case 'textarea':
        return (
          <div key={index} className="preview-field">
            <label>{section.label}</label>
            <div className="preview-textarea"></div>
          </div>
        );
      case 'scale':
        return (
          <div key={index} className="preview-field">
            <label>{section.label}</label>
            <div className="preview-scale">
              {[...Array(section.max - section.min + 1)].map((_, i) => (
                <span key={i} className="scale-number">{section.min + i}</span>
              ))}
            </div>
          </div>
        );
      case 'checklist':
        return (
          <div key={index} className="preview-field">
            <div className="preview-checklist">
              {section.items.map((item, i) => (
                <div key={i} className="checklist-item">
                  <CheckSquare size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-content">
          {/* Left side - Preview */}
          <div className="modal-preview">
            <div className="preview-document">
              {template.preview.sections.map((section, index) =>
                renderSection(section, index)
              )}
            </div>
          </div>

          {/* Right side - Details */}
          <div className="modal-details">
            <div className="modal-header">
              <span className={`template-badge ${template.badgeType}`}>
                {template.badge}
              </span>
              <h2>{template.title}</h2>
              <p className="modal-description">{template.description}</p>
            </div>

            <div className="modal-meta">
              <div className="meta-item">
                <Star size={18} fill="var(--gold)" color="var(--gold)" />
                <span>{template.rating} rating</span>
              </div>
              <div className="meta-item">
                <Download size={18} />
                <span>{template.downloads.toLocaleString()} downloads</span>
              </div>
              <div className="meta-item">
                <Users size={18} />
                <span>{template.ageLabel}</span>
              </div>
            </div>

            <div className="modal-tags">
              {template.tags.map((tag, i) => (
                <span key={i} className="template-tag">{tag}</span>
              ))}
            </div>

            <div className="modal-features">
              <h4>What's included:</h4>
              <ul>
                {template.preview.sections.filter(s => s.type !== 'header' && s.type !== 'instruction').map((section, i) => (
                  <li key={i}>
                    {section.type === 'input' && <><Type size={14} /> Text input: {section.label}</>}
                    {section.type === 'textarea' && <><AlignLeft size={14} /> Open response: {section.label}</>}
                    {section.type === 'scale' && <><Sliders size={14} /> Rating scale: {section.label}</>}
                    {section.type === 'checklist' && <><CheckSquare size={14} /> Checklist ({section.items.length} items)</>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <button className="btn btn-outline btn-lg" onClick={onDownload}>
                <Download size={20} />
                Download PDF
              </button>
              <button className="btn btn-primary btn-lg" onClick={onCustomize}>
                <Edit3 size={20} />
                Customize Template
              </button>
            </div>

            <p className="modal-note">
              {template.isFree
                ? 'This template is free to use and customize.'
                : 'This is a premium template. Upgrade to access.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TemplatePreviewModal;
