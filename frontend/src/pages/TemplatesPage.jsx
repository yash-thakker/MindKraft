import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Grid,
  List,
  Star,
  Download,
  Eye,
  X,
  FileText,
  Sparkles,
  Folder,
  FolderOpen,
  BookMarked,
  Users,
  Shield,
  ChevronDown,
  ChevronRight,
  Plus,
  Brain,
  Heart,
  Target,
  Smile,
  Moon,
  Compass,
  Briefcase,
  Baby,
  User,
  UserCheck
} from 'lucide-react';
import { templates, filters, ageFilters, modalityFilters } from '../data/dummyData';
import TemplatePreviewModal from '../components/TemplatePreviewModal';

// Category icons mapping
const categoryIcons = {
  all: FileText,
  mood: Heart,
  goal: Target,
  anxiety: Brain,
  cbt: Compass,
  mindfulness: Moon,
  values: Smile
};

// Age icons
const ageIcons = {
  all: Users,
  child: Baby,
  teen: User,
  adult: UserCheck
};

function TemplatesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeAge, setActiveAge] = useState('all');
  const [activeModality, setActiveModality] = useState('all');
  const [activeSource, setActiveSource] = useState('all'); // standard, community
  const [viewMode, setViewMode] = useState('grid');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showAISearch, setShowAISearch] = useState(false);
  const [aiSearchQuery, setAISearchQuery] = useState('');

  // Sidebar accordion states
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    age: true,
    modality: false,
    source: false,
    myLibrary: false
  });

  // Mock saved templates / my library data
  const [savedTemplates] = useState({
    cases: [
      { id: 'case-1', name: 'Case #A7B2', templates: 3 },
      { id: 'case-2', name: 'Case #C4D9', templates: 5 },
    ],
    general: [
      { id: 'gen-1', name: 'Anxiety Resources', templates: 8 },
      { id: 'gen-2', name: 'Child Therapy', templates: 4 },
    ]
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const filteredTemplates = useMemo(() => {
    return templates.filter(template => {
      const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = activeCategory === 'all' || template.category === activeCategory;
      const matchesAge = activeAge === 'all' || template.ageGroup === activeAge || template.ageGroup === 'all';
      const matchesModality = activeModality === 'all' || template.modality === activeModality;
      const matchesSource = activeSource === 'all' ||
        (activeSource === 'standard' && template.isFree) ||
        (activeSource === 'community' && !template.isFree);

      return matchesSearch && matchesCategory && matchesAge && matchesModality && matchesSource;
    });
  }, [searchQuery, activeCategory, activeAge, activeModality, activeSource]);

  const handleTemplateClick = (template) => {
    setSelectedTemplate(template);
  };

  const handleCustomize = (template) => {
    navigate(`/editor/${template.id}`);
  };

  const handleDownload = (template) => {
    alert(`Downloading "${template.title}" as PDF...`);
  };

  const clearFilters = () => {
    setActiveCategory('all');
    setActiveAge('all');
    setActiveModality('all');
    setActiveSource('all');
    setSearchQuery('');
  };

  const hasActiveFilters = activeCategory !== 'all' || activeAge !== 'all' || activeModality !== 'all' || activeSource !== 'all';

  const handleAISearch = () => {
    if (aiSearchQuery.trim()) {
      alert(`AI searching for: "${aiSearchQuery}"\n\nThis would search for templates matching mental disorders, age groups, and cultural backgrounds.`);
    }
  };

  return (
    <div className="templates-page-layout">
      {/* Left Sidebar */}
      <aside className="templates-sidebar">
        <div className="sidebar-header">
          <h2>Templates</h2>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/editor/new')}>
            <Plus size={16} />
            Create New
          </button>
        </div>

        {/* AI Search Section */}
        <div className="ai-search-section">
          <button
            className={`ai-search-toggle ${showAISearch ? 'active' : ''}`}
            onClick={() => setShowAISearch(!showAISearch)}
          >
            <Sparkles size={18} />
            AI-Powered Search
            <ChevronDown size={16} className={showAISearch ? 'rotated' : ''} />
          </button>

          {showAISearch && (
            <div className="ai-search-panel">
              <p className="ai-search-hint">
                Search by mental health conditions, age groups, cultural backgrounds...
              </p>
              <div className="ai-search-input-wrapper">
                <textarea
                  placeholder="e.g., anxiety worksheets for Indian teenagers dealing with exam stress"
                  value={aiSearchQuery}
                  onChange={(e) => setAISearchQuery(e.target.value)}
                  rows={3}
                />
                <button className="btn btn-primary btn-sm" onClick={handleAISearch}>
                  <Sparkles size={14} />
                  Search
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Regular Search */}
        <div className="sidebar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery('')}>
              <X size={14} />
            </button>
          )}
        </div>

        {/* Filter Sections */}
        <div className="sidebar-filters">
          {/* Category Filter */}
          <div className="filter-section">
            <button
              className="filter-section-header"
              onClick={() => toggleSection('category')}
            >
              {expandedSections.category ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Category</span>
              {activeCategory !== 'all' && <span className="active-indicator" />}
            </button>
            {expandedSections.category && (
              <div className="filter-section-content">
                {filters.map(filter => {
                  const IconComponent = categoryIcons[filter.id] || FileText;
                  return (
                    <button
                      key={filter.id}
                      className={`filter-item ${activeCategory === filter.id ? 'active' : ''}`}
                      onClick={() => setActiveCategory(filter.id)}
                    >
                      <IconComponent size={16} />
                      <span>{filter.label}</span>
                      <span className="filter-count">{filter.count}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Age Group Filter */}
          <div className="filter-section">
            <button
              className="filter-section-header"
              onClick={() => toggleSection('age')}
            >
              {expandedSections.age ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Age Group</span>
              {activeAge !== 'all' && <span className="active-indicator" />}
            </button>
            {expandedSections.age && (
              <div className="filter-section-content">
                {ageFilters.map(filter => {
                  const IconComponent = ageIcons[filter.id] || Users;
                  return (
                    <button
                      key={filter.id}
                      className={`filter-item ${activeAge === filter.id ? 'active' : ''}`}
                      onClick={() => setActiveAge(filter.id)}
                    >
                      <IconComponent size={16} />
                      <span>{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Modality Filter */}
          <div className="filter-section">
            <button
              className="filter-section-header"
              onClick={() => toggleSection('modality')}
            >
              {expandedSections.modality ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Modality</span>
              {activeModality !== 'all' && <span className="active-indicator" />}
            </button>
            {expandedSections.modality && (
              <div className="filter-section-content">
                {modalityFilters.map(filter => (
                  <button
                    key={filter.id}
                    className={`filter-item ${activeModality === filter.id ? 'active' : ''}`}
                    onClick={() => setActiveModality(filter.id)}
                  >
                    <Briefcase size={16} />
                    <span>{filter.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Source Filter (Standard/Community) */}
          <div className="filter-section">
            <button
              className="filter-section-header"
              onClick={() => toggleSection('source')}
            >
              {expandedSections.source ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <span>Source</span>
              {activeSource !== 'all' && <span className="active-indicator" />}
            </button>
            {expandedSections.source && (
              <div className="filter-section-content">
                <button
                  className={`filter-item ${activeSource === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveSource('all')}
                >
                  <FileText size={16} />
                  <span>All Templates</span>
                </button>
                <button
                  className={`filter-item ${activeSource === 'standard' ? 'active' : ''}`}
                  onClick={() => setActiveSource('standard')}
                >
                  <Shield size={16} />
                  <span>Standard Library</span>
                </button>
                <button
                  className={`filter-item ${activeSource === 'community' ? 'active' : ''}`}
                  onClick={() => setActiveSource('community')}
                >
                  <Users size={16} />
                  <span>Community</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="sidebar-divider" />

        {/* My Library Section */}
        <div className="my-library-section">
          <div className="filter-section">
            <button
              className="filter-section-header"
              onClick={() => toggleSection('myLibrary')}
            >
              {expandedSections.myLibrary ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <BookMarked size={16} />
              <span>My Library</span>
            </button>
            {expandedSections.myLibrary && (
              <div className="filter-section-content">
                {/* Case-based */}
                <div className="library-subsection">
                  <div className="library-subsection-header">
                    <Folder size={14} />
                    <span>By Case</span>
                  </div>
                  {savedTemplates.cases.map(caseItem => (
                    <button key={caseItem.id} className="library-item">
                      <FolderOpen size={14} />
                      <span>{caseItem.name}</span>
                      <span className="library-count">{caseItem.templates}</span>
                    </button>
                  ))}
                </div>

                {/* General categories */}
                <div className="library-subsection">
                  <div className="library-subsection-header">
                    <Folder size={14} />
                    <span>By Category</span>
                  </div>
                  {savedTemplates.general.map(item => (
                    <button key={item.id} className="library-item">
                      <FolderOpen size={14} />
                      <span>{item.name}</span>
                      <span className="library-count">{item.templates}</span>
                    </button>
                  ))}
                </div>

                <button className="add-folder-btn">
                  <Plus size={14} />
                  Create New Folder
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button className="clear-all-filters" onClick={clearFilters}>
            <X size={14} />
            Clear all filters
          </button>
        )}
      </aside>

      {/* Main Content */}
      <main className="templates-main">
        {/* Top Bar */}
        <div className="templates-topbar">
          <div className="topbar-left">
            <span className="results-count">
              {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''}
            </span>
            {hasActiveFilters && (
              <div className="active-filters-pills">
                {activeCategory !== 'all' && (
                  <span className="active-filter-pill">
                    {filters.find(f => f.id === activeCategory)?.label}
                    <button onClick={() => setActiveCategory('all')}><X size={12} /></button>
                  </span>
                )}
                {activeAge !== 'all' && (
                  <span className="active-filter-pill">
                    {ageFilters.find(f => f.id === activeAge)?.label}
                    <button onClick={() => setActiveAge('all')}><X size={12} /></button>
                  </span>
                )}
                {activeModality !== 'all' && (
                  <span className="active-filter-pill">
                    {modalityFilters.find(f => f.id === activeModality)?.label}
                    <button onClick={() => setActiveModality('all')}><X size={12} /></button>
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="topbar-right">
            <div className="view-toggle">
              <button
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                <Grid size={18} />
              </button>
              <button
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
                title="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="templates-content">
          {filteredTemplates.length === 0 ? (
            <div className="no-results">
              <FileText size={48} />
              <h3>No templates found</h3>
              <p>Try adjusting your filters or search query</p>
              <button className="btn btn-outline" onClick={clearFilters}>Clear filters</button>
            </div>
          ) : (
            <div className={`templates-${viewMode}`}>
              {filteredTemplates.map(template => (
                <div
                  key={template.id}
                  className={`template-card-full ${viewMode}`}
                  onClick={() => handleTemplateClick(template)}
                >
                  <div className="template-card-preview">
                    <div className={`template-badge ${template.badgeType}`}>
                      {template.badge}
                    </div>
                    {!template.isFree && (
                      <div className="template-premium-badge">
                        <Sparkles size={12} />
                        Premium
                      </div>
                    )}
                    <span className="template-age-badge">{template.ageLabel}</span>
                    <FileText size={40} strokeWidth={1} />
                  </div>

                  <div className="template-card-content">
                    <h3 className="template-card-title">{template.title}</h3>
                    <p className="template-card-description">{template.description}</p>

                    <div className="template-card-meta">
                      <div className="template-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{template.rating}</span>
                      </div>
                      <div className="template-downloads">
                        <Download size={14} />
                        <span>{template.downloads.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="template-card-tags">
                      {template.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="template-tag">{tag}</span>
                      ))}
                    </div>

                    <div className="template-card-actions">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTemplateClick(template);
                        }}
                      >
                        <Eye size={16} />
                        Preview
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCustomize(template);
                        }}
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <TemplatePreviewModal
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onCustomize={() => handleCustomize(selectedTemplate)}
          onDownload={() => handleDownload(selectedTemplate)}
        />
      )}
    </div>
  );
}

export default TemplatesPage;
