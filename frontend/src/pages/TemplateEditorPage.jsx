import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Download,
  Eye,
  Undo2,
  Redo2,
  Cloud,
  CloudUpload,
  History,
  ChevronDown,
  Type,
  AlignLeft,
  TextCursor,
  FileText,
  Sliders,
  CheckSquare,
  Table,
  Image,
  ImagePlus,
  Stamp,
  Sparkles,
  Globe,
  Palette,
  Baby,
  GripVertical,
  Trash2,
  Copy,
  MoreHorizontal,
  Plus,
  X,
  Wand2,
  MessageSquare,
  Loader2,
  Check,
  ExternalLink,
  FileDown,
  Link2,
  FileSpreadsheet,
  Printer,
  ChevronRight
} from 'lucide-react';
import { templates } from '../data/dummyData';

// Element type configurations
const elementTypes = {
  header: {
    icon: Type,
    label: 'Header',
    description: 'Add a title or section heading',
    defaultContent: { text: 'Section Title', level: 1 }
  },
  instruction: {
    icon: AlignLeft,
    label: 'Instructions',
    description: 'Add guidance text for the user',
    defaultContent: { text: 'Enter instructions here...' }
  },
  shortAnswer: {
    icon: TextCursor,
    label: 'Short Answer',
    description: 'Single line text input',
    defaultContent: { label: 'Question', placeholder: 'Your answer...' }
  },
  longAnswer: {
    icon: FileText,
    label: 'Long Answer',
    description: 'Multi-line text area',
    defaultContent: { label: 'Question', placeholder: 'Write your response...', rows: 4 }
  },
  scale: {
    icon: Sliders,
    label: 'Rating Scale',
    description: 'Numeric rating (1-10)',
    defaultContent: { label: 'Rate your experience', min: 1, max: 10, leftLabel: 'Low', rightLabel: 'High' }
  },
  checklist: {
    icon: CheckSquare,
    label: 'Checklist',
    description: 'Multiple checkbox options',
    defaultContent: { label: 'Select all that apply', items: ['Option 1', 'Option 2', 'Option 3'] }
  },
  table: {
    icon: Table,
    label: 'Table',
    description: 'Add a data table',
    defaultContent: { rows: 3, cols: 3, headers: ['Column 1', 'Column 2', 'Column 3'], data: [['', '', ''], ['', '', '']] }
  },
  image: {
    icon: Image,
    label: 'Image',
    description: 'Upload or add an image',
    defaultContent: { src: null, alt: 'Image', caption: '' }
  }
};

// Sidebar sections
const sidebarSections = [
  { id: 'elements', label: 'Elements', icon: Plus },
  { id: 'images', label: 'Image Library', icon: ImagePlus },
  { id: 'branding', label: 'Branding', icon: Stamp },
  { id: 'ai', label: 'AI Examples', icon: Sparkles },
  { id: 'language', label: 'Language', icon: Globe },
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'ageStyle', label: 'Age Visuals', icon: Baby }
];

// Color palettes
const colorPalettes = {
  calm: { name: 'Calm & Serene', colors: ['#E8F5E9', '#C8E6C9', '#A5D6A7', '#81C784', '#66BB6A'] },
  warm: { name: 'Warm & Comforting', colors: ['#FFF3E0', '#FFE0B2', '#FFCC80', '#FFB74D', '#FFA726'] },
  focus: { name: 'Focus & Clarity', colors: ['#E3F2FD', '#BBDEFB', '#90CAF9', '#64B5F6', '#42A5F5'] },
  energy: { name: 'Energy & Motivation', colors: ['#FCE4EC', '#F8BBD9', '#F48FB1', '#F06292', '#EC407A'] },
  nature: { name: 'Nature & Growth', colors: ['#F1F8E9', '#DCEDC8', '#C5E1A5', '#AED581', '#9CCC65'] },
  neutral: { name: 'Professional', colors: ['#FAFAFA', '#F5F5F5', '#EEEEEE', '#E0E0E0', '#BDBDBD'] }
};

// Age style presets
const agePresets = {
  children: {
    label: 'Children (5-12)',
    description: 'Colorful, fun, large elements',
    preview: '🎨',
    styles: { fontSize: 'xl', borderRadius: 'full', colors: 'playful' }
  },
  teens: {
    label: 'Teens (13-17)',
    description: 'Modern, trendy aesthetic',
    preview: '✨',
    styles: { fontSize: 'lg', borderRadius: 'lg', colors: 'modern' }
  },
  adults: {
    label: 'Adults (18-60)',
    description: 'Clean, professional look',
    preview: '📋',
    styles: { fontSize: 'md', borderRadius: 'md', colors: 'professional' }
  },
  seniors: {
    label: 'Seniors (60+)',
    description: 'Large text, high contrast',
    preview: '👓',
    styles: { fontSize: '2xl', borderRadius: 'sm', colors: 'highContrast' }
  }
};

// Languages
const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' }
];

// Sample image library
const imageLibrary = {
  emotions: [
    { id: 1, name: 'Happy', url: '/images/happy.svg', category: 'emotions' },
    { id: 2, name: 'Sad', url: '/images/sad.svg', category: 'emotions' },
    { id: 3, name: 'Calm', url: '/images/calm.svg', category: 'emotions' },
    { id: 4, name: 'Anxious', url: '/images/anxious.svg', category: 'emotions' }
  ],
  nature: [
    { id: 5, name: 'Tree', url: '/images/tree.svg', category: 'nature' },
    { id: 6, name: 'Sun', url: '/images/sun.svg', category: 'nature' },
    { id: 7, name: 'Mountain', url: '/images/mountain.svg', category: 'nature' }
  ],
  activities: [
    { id: 8, name: 'Meditation', url: '/images/meditation.svg', category: 'activities' },
    { id: 9, name: 'Exercise', url: '/images/exercise.svg', category: 'activities' }
  ]
};

function TemplateEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Core state
  const [template, setTemplate] = useState(null);
  const [templateTitle, setTemplateTitle] = useState('Untitled Worksheet');
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [activeSidebarSection, setActiveSidebarSection] = useState('elements');

  // History for undo/redo
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [versions, setVersions] = useState([]);

  // Settings
  const [selectedPalette, setSelectedPalette] = useState('calm');
  const [selectedAgePreset, setSelectedAgePreset] = useState('adults');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [brandSettings, setBrandSettings] = useState({
    logo: null,
    showOnEveryPage: true,
    position: 'top-right',
    footerText: ''
  });

  // AI state
  const [showAIBubble, setShowAIBubble] = useState(false);
  const [aiBubblePosition, setAiBubblePosition] = useState({ x: 0, y: 0 });
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAIGenerating, setIsAIGenerating] = useState(false);

  // Export modal
  const [showExportModal, setShowExportModal] = useState(false);
  const [showVersionsModal, setShowVersionsModal] = useState(false);

  // Refs
  const canvasRef = useRef(null);
  const elementRefs = useRef({});

  // Convert template section to editor element
  const convertSectionToElement = (section, index) => {
    const baseElement = {
      id: `element-${Date.now()}-${index}`,
      order: index
    };

    switch (section.type) {
      case 'header':
        return {
          ...baseElement,
          type: 'header',
          content: { text: section.content || 'Header', level: 1 }
        };
      case 'instruction':
        return {
          ...baseElement,
          type: 'instruction',
          content: { text: section.content || 'Instructions...' }
        };
      case 'input':
        return {
          ...baseElement,
          type: 'shortAnswer',
          content: {
            label: section.label || 'Question',
            placeholder: 'Your answer...'
          }
        };
      case 'textarea':
        return {
          ...baseElement,
          type: 'longAnswer',
          content: {
            label: section.label || 'Question',
            placeholder: 'Write your response...',
            rows: 4
          }
        };
      case 'scale':
        return {
          ...baseElement,
          type: 'scale',
          content: {
            label: section.label || 'Rating',
            min: section.min || 1,
            max: section.max || 10,
            leftLabel: 'Low',
            rightLabel: 'High'
          }
        };
      case 'checklist':
        return {
          ...baseElement,
          type: 'checklist',
          content: {
            label: section.label || 'Select all that apply',
            items: section.items || ['Option 1', 'Option 2', 'Option 3']
          }
        };
      case 'table':
        return {
          ...baseElement,
          type: 'table',
          content: {
            rows: 3,
            cols: section.columns?.length || 3,
            headers: section.columns || ['Column 1', 'Column 2', 'Column 3'],
            data: [['', '', ''], ['', '', '']]
          }
        };
      case 'checkbox':
        return {
          ...baseElement,
          type: 'checklist',
          content: {
            label: section.label || 'Options',
            items: section.options || ['Yes', 'No']
          }
        };
      // Handle special types that we'll render as placeholders/images
      case 'wheel':
      case 'mountain':
      case 'body':
      case 'compass':
        return {
          ...baseElement,
          type: 'instruction',
          content: {
            text: `[Interactive ${section.type} element - ${section.emotions?.join(', ') || section.parts?.join(', ') || section.directions?.join(', ') || `${section.steps || ''} steps`}]`
          }
        };
      default:
        return {
          ...baseElement,
          type: 'instruction',
          content: { text: section.content || section.label || 'Content' }
        };
    }
  };

  // Load template
  useEffect(() => {
    if (id && id !== 'new') {
      const found = templates.find(t => t.id === parseInt(id));
      if (found) {
        setTemplate(found);
        setTemplateTitle(found.title);
        // Convert preview sections to elements
        if (found.preview?.sections) {
          const initialElements = found.preview.sections.map((section, index) =>
            convertSectionToElement(section, index)
          );
          setElements(initialElements);
          saveToHistory(initialElements);
        }
      }
    } else {
      // New template
      const defaultElements = [
        {
          id: `element-${Date.now()}-0`,
          type: 'header',
          content: { text: 'Worksheet Title', level: 1 },
          order: 0
        },
        {
          id: `element-${Date.now()}-1`,
          type: 'instruction',
          content: { text: 'Complete the following exercises...' },
          order: 1
        }
      ];
      setElements(defaultElements);
      saveToHistory(defaultElements);
    }
  }, [id]);

  // Save to history
  const saveToHistory = useCallback((newElements) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(JSON.stringify(newElements));
      return newHistory.slice(-50); // Keep last 50 states
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  }, [historyIndex]);

  // Undo
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setElements(JSON.parse(history[newIndex]));
    }
  }, [history, historyIndex]);

  // Redo
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setElements(JSON.parse(history[newIndex]));
    }
  }, [history, historyIndex]);

  // Add element
  const addElement = (type) => {
    const config = elementTypes[type];
    const newElement = {
      id: `element-${Date.now()}`,
      type,
      content: { ...config.defaultContent },
      order: elements.length
    };
    const newElements = [...elements, newElement];
    setElements(newElements);
    saveToHistory(newElements);
    setSelectedElement(newElement.id);
  };

  // Update element
  const updateElement = (elementId, updates) => {
    const newElements = elements.map(el =>
      el.id === elementId ? { ...el, content: { ...el.content, ...updates } } : el
    );
    setElements(newElements);
    saveToHistory(newElements);
  };

  // Delete element
  const deleteElement = (elementId) => {
    const newElements = elements.filter(el => el.id !== elementId);
    setElements(newElements);
    saveToHistory(newElements);
    if (selectedElement === elementId) {
      setSelectedElement(null);
      setShowAIBubble(false);
    }
  };

  // Duplicate element
  const duplicateElement = (elementId) => {
    const element = elements.find(el => el.id === elementId);
    if (element) {
      const newElement = {
        ...element,
        id: `element-${Date.now()}`,
        order: elements.length
      };
      const newElements = [...elements, newElement];
      setElements(newElements);
      saveToHistory(newElements);
    }
  };

  // Move element
  const moveElement = (elementId, direction) => {
    const index = elements.findIndex(el => el.id === elementId);
    if ((direction === -1 && index === 0) || (direction === 1 && index === elements.length - 1)) {
      return;
    }
    const newElements = [...elements];
    const temp = newElements[index];
    newElements[index] = newElements[index + direction];
    newElements[index + direction] = temp;
    newElements.forEach((el, i) => el.order = i);
    setElements(newElements);
    saveToHistory(newElements);
  };

  // Handle element selection and AI bubble
  const handleElementClick = (elementId, event) => {
    setSelectedElement(elementId);

    // Position AI bubble near the element
    const elementRef = elementRefs.current[elementId];
    if (elementRef) {
      const rect = elementRef.getBoundingClientRect();
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      if (canvasRect) {
        setAiBubblePosition({
          x: rect.right - canvasRect.left + 10,
          y: rect.top - canvasRect.top
        });
      }
    }
  };

  // AI Generation
  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;

    setIsAIGenerating(true);

    // Simulate AI generation
    setTimeout(() => {
      const element = elements.find(el => el.id === selectedElement);
      if (element) {
        let generatedContent = '';

        if (element.type === 'instruction') {
          generatedContent = `Based on your prompt "${aiPrompt}": Here's a culturally relevant example - When Priya feels overwhelmed before exams, she can use this breathing technique...`;
        } else if (element.type === 'header') {
          generatedContent = `${aiPrompt} - A Mindful Approach`;
        } else {
          generatedContent = `AI-generated content for: ${aiPrompt}`;
        }

        updateElement(selectedElement, {
          text: element.content.text ? generatedContent : undefined,
          label: element.content.label ? generatedContent : undefined
        });
      }

      setIsAIGenerating(false);
      setAiPrompt('');
      setShowAIBubble(false);
    }, 1500);
  };

  // Save version
  const saveVersion = () => {
    const newVersion = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      elements: JSON.stringify(elements),
      title: templateTitle
    };
    setVersions(prev => [...prev, newVersion]);
  };

  // Preview in new tab
  const openPreview = () => {
    // In a real app, this would open a preview page
    const previewWindow = window.open('', '_blank');
    previewWindow.document.write(`
      <html>
        <head>
          <title>Preview: ${templateTitle}</title>
          <style>
            body { font-family: system-ui, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
            h1, h2, h3 { color: #2d3748; }
            .instruction { background: #e8f5e9; padding: 12px 16px; border-radius: 8px; color: #2e7d32; margin: 16px 0; }
            .field { margin: 20px 0; }
            .field label { display: block; font-weight: 500; margin-bottom: 8px; }
            .field input, .field textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
          </style>
        </head>
        <body>
          <h1>${templateTitle}</h1>
          <p>Preview generated at ${new Date().toLocaleString()}</p>
          <hr/>
          ${elements.map(el => {
            if (el.type === 'header') return `<h${el.content.level || 2}>${el.content.text}</h${el.content.level || 2}>`;
            if (el.type === 'instruction') return `<div class="instruction">${el.content.text}</div>`;
            if (el.type === 'shortAnswer') return `<div class="field"><label>${el.content.label}</label><input type="text" placeholder="${el.content.placeholder}"/></div>`;
            if (el.type === 'longAnswer') return `<div class="field"><label>${el.content.label}</label><textarea rows="${el.content.rows}" placeholder="${el.content.placeholder}"></textarea></div>`;
            return '';
          }).join('')}
        </body>
      </html>
    `);
  };

  // Render element in canvas
  const renderElement = (element) => {
    const isSelected = selectedElement === element.id;
    const config = elementTypes[element.type];

    return (
      <div
        key={element.id}
        ref={el => elementRefs.current[element.id] = el}
        className={`canvas-element ${isSelected ? 'selected' : ''}`}
        onClick={(e) => handleElementClick(element.id, e)}
      >
        <div className="element-drag-handle">
          <GripVertical size={16} />
        </div>

        <div className="element-content">
          {element.type === 'header' && (
            <input
              type="text"
              className={`header-input level-${element.content.level || 1}`}
              value={element.content.text}
              onChange={(e) => updateElement(element.id, { text: e.target.value })}
              placeholder="Enter heading..."
            />
          )}

          {element.type === 'instruction' && (
            <textarea
              className="instruction-input"
              value={element.content.text}
              onChange={(e) => updateElement(element.id, { text: e.target.value })}
              placeholder="Enter instructions..."
              rows={3}
            />
          )}

          {element.type === 'shortAnswer' && (
            <div className="field-editor">
              <input
                type="text"
                className="field-label-input"
                value={element.content.label}
                onChange={(e) => updateElement(element.id, { label: e.target.value })}
                placeholder="Question label..."
              />
              <div className="field-preview">
                <input type="text" placeholder={element.content.placeholder} disabled />
              </div>
            </div>
          )}

          {element.type === 'longAnswer' && (
            <div className="field-editor">
              <input
                type="text"
                className="field-label-input"
                value={element.content.label}
                onChange={(e) => updateElement(element.id, { label: e.target.value })}
                placeholder="Question label..."
              />
              <div className="field-preview">
                <textarea placeholder={element.content.placeholder} rows={element.content.rows} disabled />
              </div>
            </div>
          )}

          {element.type === 'scale' && (
            <div className="scale-editor">
              <input
                type="text"
                className="field-label-input"
                value={element.content.label}
                onChange={(e) => updateElement(element.id, { label: e.target.value })}
                placeholder="Scale label..."
              />
              <div className="scale-preview">
                <span className="scale-label">{element.content.leftLabel}</span>
                <div className="scale-numbers">
                  {Array.from({ length: element.content.max - element.content.min + 1 }, (_, i) => (
                    <span key={i} className="scale-number">{element.content.min + i}</span>
                  ))}
                </div>
                <span className="scale-label">{element.content.rightLabel}</span>
              </div>
            </div>
          )}

          {element.type === 'checklist' && (
            <div className="checklist-editor">
              <input
                type="text"
                className="field-label-input"
                value={element.content.label}
                onChange={(e) => updateElement(element.id, { label: e.target.value })}
                placeholder="Checklist label..."
              />
              <div className="checklist-items">
                {element.content.items.map((item, index) => (
                  <div key={index} className="checklist-item">
                    <CheckSquare size={16} />
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const newItems = [...element.content.items];
                        newItems[index] = e.target.value;
                        updateElement(element.id, { items: newItems });
                      }}
                    />
                    <button
                      className="remove-item-btn"
                      onClick={() => {
                        const newItems = element.content.items.filter((_, i) => i !== index);
                        updateElement(element.id, { items: newItems });
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                <button
                  className="add-item-btn"
                  onClick={() => updateElement(element.id, {
                    items: [...element.content.items, `Option ${element.content.items.length + 1}`]
                  })}
                >
                  <Plus size={14} /> Add option
                </button>
              </div>
            </div>
          )}

          {element.type === 'table' && (
            <div className="table-editor">
              <table>
                <thead>
                  <tr>
                    {element.content.headers.map((header, i) => (
                      <th key={i}>
                        <input
                          type="text"
                          value={header}
                          onChange={(e) => {
                            const newHeaders = [...element.content.headers];
                            newHeaders[i] = e.target.value;
                            updateElement(element.id, { headers: newHeaders });
                          }}
                        />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {element.content.data.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>
                          <input
                            type="text"
                            value={cell}
                            onChange={(e) => {
                              const newData = [...element.content.data];
                              newData[rowIndex][cellIndex] = e.target.value;
                              updateElement(element.id, { data: newData });
                            }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {element.type === 'image' && (
            <div className="image-editor">
              {element.content.src ? (
                <div className="image-preview">
                  <img src={element.content.src} alt={element.content.alt} />
                  <input
                    type="text"
                    className="image-caption"
                    value={element.content.caption}
                    onChange={(e) => updateElement(element.id, { caption: e.target.value })}
                    placeholder="Add caption..."
                  />
                </div>
              ) : (
                <div className="image-placeholder">
                  <Image size={32} />
                  <span>Click to add image</span>
                </div>
              )}
            </div>
          )}
        </div>

        {isSelected && (
          <div className="element-actions">
            <button onClick={() => setShowAIBubble(!showAIBubble)} title="AI Assist">
              <Sparkles size={14} />
            </button>
            <button onClick={() => moveElement(element.id, -1)} title="Move up">
              <ChevronDown size={14} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button onClick={() => moveElement(element.id, 1)} title="Move down">
              <ChevronDown size={14} />
            </button>
            <button onClick={() => duplicateElement(element.id)} title="Duplicate">
              <Copy size={14} />
            </button>
            <button onClick={() => deleteElement(element.id)} className="delete" title="Delete">
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="editor-page">
      {/* Top Toolbar */}
      <div className="editor-toolbar">
        <div className="toolbar-left">
          <button className="toolbar-btn" onClick={() => navigate('/templates')}>
            <ArrowLeft size={18} />
          </button>
          <div className="toolbar-divider" />
          <input
            type="text"
            className="title-input"
            value={templateTitle}
            onChange={(e) => setTemplateTitle(e.target.value)}
          />
        </div>

        <div className="toolbar-center">
          <button className="toolbar-btn" onClick={undo} disabled={historyIndex <= 0} title="Undo (Ctrl+Z)">
            <Undo2 size={18} />
          </button>
          <button className="toolbar-btn" onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo (Ctrl+Y)">
            <Redo2 size={18} />
          </button>
          <div className="toolbar-divider" />
          <button className="toolbar-btn" onClick={() => setShowVersionsModal(true)} title="Version History">
            <History size={18} />
            <span>Versions</span>
          </button>
        </div>

        <div className="toolbar-right">
          <button className="toolbar-btn" onClick={openPreview} title="Preview">
            <Eye size={18} />
            <span>Preview</span>
            <ExternalLink size={14} />
          </button>

          <div className="toolbar-divider" />

          <div className="save-dropdown">
            <button className="toolbar-btn">
              <CloudUpload size={18} />
              <span>Save to</span>
              <ChevronDown size={14} />
            </button>
            <div className="dropdown-content">
              <button><Cloud size={16} /> Google Drive</button>
              <button><Cloud size={16} /> OneDrive</button>
              <button><Save size={16} /> Local Save</button>
            </div>
          </div>

          <button className="toolbar-btn primary" onClick={() => setShowExportModal(true)}>
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="editor-body">
        {/* Left Sidebar */}
        <div className="editor-sidebar">
          <div className="sidebar-tabs">
            {sidebarSections.map(section => (
              <button
                key={section.id}
                className={`sidebar-tab ${activeSidebarSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSidebarSection(section.id)}
                title={section.label}
              >
                <section.icon size={20} />
              </button>
            ))}
          </div>

          <div className="sidebar-content">
            {activeSidebarSection === 'elements' && (
              <div className="sidebar-panel">
                <h3>Add Elements</h3>
                <p className="panel-description">Drag or click to add to canvas</p>
                <div className="element-grid">
                  {Object.entries(elementTypes).map(([type, config]) => (
                    <button
                      key={type}
                      className="element-btn"
                      onClick={() => addElement(type)}
                    >
                      <config.icon size={20} />
                      <span>{config.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSidebarSection === 'images' && (
              <div className="sidebar-panel">
                <h3>Image Library</h3>
                <p className="panel-description">Culturally relevant illustrations</p>

                <div className="image-upload-area">
                  <ImagePlus size={24} />
                  <span>Upload Image</span>
                  <input type="file" accept="image/*" />
                </div>

                <div className="image-categories">
                  {Object.entries(imageLibrary).map(([category, images]) => (
                    <div key={category} className="image-category">
                      <h4>{category.charAt(0).toUpperCase() + category.slice(1)}</h4>
                      <div className="image-grid">
                        {images.map(img => (
                          <div key={img.id} className="image-item" title={img.name}>
                            <div className="image-placeholder-small">
                              <Image size={20} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="ai-image-section">
                  <h4>AI Image Generation</h4>
                  <p>Generate custom illustrations</p>
                  <div className="ai-image-input">
                    <input type="text" placeholder="Describe the image..." />
                    <button><Wand2 size={16} /></button>
                  </div>
                </div>
              </div>
            )}

            {activeSidebarSection === 'branding' && (
              <div className="sidebar-panel">
                <h3>Branding</h3>
                <p className="panel-description">Letterhead & footer settings</p>

                <div className="brand-section">
                  <label>Practice Logo</label>
                  <div className="logo-upload">
                    {brandSettings.logo ? (
                      <div className="logo-preview">
                        <img src={brandSettings.logo} alt="Logo" />
                        <button onClick={() => setBrandSettings({...brandSettings, logo: null})}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div className="logo-placeholder">
                        <Stamp size={24} />
                        <span>Upload logo</span>
                        <input type="file" accept="image/*" onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => setBrandSettings({...brandSettings, logo: reader.result});
                            reader.readAsDataURL(file);
                          }
                        }} />
                      </div>
                    )}
                  </div>
                </div>

                <div className="brand-section">
                  <label>Logo Position</label>
                  <select
                    value={brandSettings.position}
                    onChange={(e) => setBrandSettings({...brandSettings, position: e.target.value})}
                  >
                    <option value="top-left">Top Left</option>
                    <option value="top-center">Top Center</option>
                    <option value="top-right">Top Right</option>
                  </select>
                </div>

                <div className="brand-section">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={brandSettings.showOnEveryPage}
                      onChange={(e) => setBrandSettings({...brandSettings, showOnEveryPage: e.target.checked})}
                    />
                    Show on every page
                  </label>
                </div>

                <div className="brand-section">
                  <label>Footer Text</label>
                  <textarea
                    value={brandSettings.footerText}
                    onChange={(e) => setBrandSettings({...brandSettings, footerText: e.target.value})}
                    placeholder="© 2024 Your Practice Name..."
                    rows={2}
                  />
                </div>
              </div>
            )}

            {activeSidebarSection === 'ai' && (
              <div className="sidebar-panel">
                <h3>AI Examples</h3>
                <p className="panel-description">Generate culturally relevant content</p>

                <div className="ai-prompt-section">
                  <label>Describe what you need</label>
                  <textarea
                    placeholder="e.g., Anxiety coping examples for a teenage student in Chennai..."
                    rows={4}
                  />
                  <button className="ai-generate-btn">
                    <Sparkles size={16} />
                    Generate Examples
                  </button>
                </div>

                <div className="ai-suggestions">
                  <h4>Quick Suggestions</h4>
                  <div className="suggestion-chips">
                    <button>Anxiety coping</button>
                    <button>Gratitude prompts</button>
                    <button>Goal setting</button>
                    <button>Emotion identification</button>
                    <button>Relaxation techniques</button>
                    <button>Communication skills</button>
                  </div>
                </div>

                <div className="ai-case-section">
                  <h4>Create for Case</h4>
                  <p>Generate examples tailored to a patient profile</p>
                  <button className="create-case-btn">
                    <Plus size={16} />
                    Select or Create Case
                  </button>
                </div>
              </div>
            )}

            {activeSidebarSection === 'language' && (
              <div className="sidebar-panel">
                <h3>Language</h3>
                <p className="panel-description">Worksheet language settings</p>

                <div className="language-list">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      className={`language-btn ${selectedLanguage === lang.code ? 'active' : ''}`}
                      onClick={() => setSelectedLanguage(lang.code)}
                    >
                      <span className="lang-name">{lang.name}</span>
                      <span className="lang-native">{lang.native}</span>
                      {selectedLanguage === lang.code && <Check size={16} />}
                    </button>
                  ))}
                </div>

                <div className="translate-section">
                  <button className="translate-btn">
                    <Globe size={16} />
                    AI Translate Worksheet
                  </button>
                  <p className="translate-note">Translates all text content while preserving formatting</p>
                </div>
              </div>
            )}

            {activeSidebarSection === 'colors' && (
              <div className="sidebar-panel">
                <h3>Color Palette</h3>
                <p className="panel-description">Set the worksheet color scheme</p>

                <div className="palette-list">
                  {Object.entries(colorPalettes).map(([key, palette]) => (
                    <button
                      key={key}
                      className={`palette-btn ${selectedPalette === key ? 'active' : ''}`}
                      onClick={() => setSelectedPalette(key)}
                    >
                      <div className="palette-colors">
                        {palette.colors.map((color, i) => (
                          <span key={i} style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <span className="palette-name">{palette.name}</span>
                      {selectedPalette === key && <Check size={16} />}
                    </button>
                  ))}
                </div>

                <div className="custom-color-section">
                  <h4>Custom Colors</h4>
                  <div className="color-picker-row">
                    <label>Primary</label>
                    <input type="color" defaultValue="#4CAF50" />
                  </div>
                  <div className="color-picker-row">
                    <label>Secondary</label>
                    <input type="color" defaultValue="#81C784" />
                  </div>
                  <div className="color-picker-row">
                    <label>Background</label>
                    <input type="color" defaultValue="#FAFAFA" />
                  </div>
                </div>
              </div>
            )}

            {activeSidebarSection === 'ageStyle' && (
              <div className="sidebar-panel">
                <h3>Age-Based Visuals</h3>
                <p className="panel-description">Adjust style for target age group</p>

                <div className="age-preset-list">
                  {Object.entries(agePresets).map(([key, preset]) => (
                    <button
                      key={key}
                      className={`age-preset-btn ${selectedAgePreset === key ? 'active' : ''}`}
                      onClick={() => setSelectedAgePreset(key)}
                    >
                      <span className="preset-emoji">{preset.preview}</span>
                      <div className="preset-info">
                        <span className="preset-label">{preset.label}</span>
                        <span className="preset-description">{preset.description}</span>
                      </div>
                      {selectedAgePreset === key && <Check size={16} />}
                    </button>
                  ))}
                </div>

                <div className="age-style-options">
                  <h4>Style Options</h4>

                  <div className="style-option">
                    <label>Background Style</label>
                    <select>
                      <option>Plain</option>
                      <option>Subtle Pattern</option>
                      <option>Colorful (Kids)</option>
                      <option>High Contrast</option>
                    </select>
                  </div>

                  <div className="style-option">
                    <label>Font Size</label>
                    <select>
                      <option>Small</option>
                      <option>Medium</option>
                      <option>Large</option>
                      <option>Extra Large</option>
                    </select>
                  </div>

                  <div className="style-option">
                    <label>Border Radius</label>
                    <select>
                      <option>Sharp</option>
                      <option>Rounded</option>
                      <option>Very Rounded (Kids)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Canvas */}
        <div className="editor-canvas-area" ref={canvasRef}>
          <div
            className={`canvas-paper age-${selectedAgePreset}`}
            style={{
              '--primary-color': colorPalettes[selectedPalette].colors[3],
              '--secondary-color': colorPalettes[selectedPalette].colors[1],
              '--bg-color': colorPalettes[selectedPalette].colors[0]
            }}
          >
            {/* Branding Header */}
            {brandSettings.logo && (
              <div className={`brand-header ${brandSettings.position}`}>
                <img src={brandSettings.logo} alt="Logo" />
              </div>
            )}

            {/* Canvas Elements */}
            <div className="canvas-elements">
              {elements.map(element => renderElement(element))}

              {elements.length === 0 && (
                <div className="canvas-empty">
                  <Plus size={40} />
                  <h3>Start Building</h3>
                  <p>Add elements from the left sidebar</p>
                </div>
              )}
            </div>

            {/* Branding Footer */}
            {brandSettings.footerText && (
              <div className="brand-footer">
                {brandSettings.footerText}
              </div>
            )}
          </div>

          {/* AI Bubble */}
          {showAIBubble && selectedElement && (
            <div
              className="ai-bubble"
              style={{
                top: aiBubblePosition.y,
                left: Math.min(aiBubblePosition.x, window.innerWidth - 320)
              }}
            >
              <div className="ai-bubble-header">
                <Sparkles size={16} />
                <span>AI Assistant</span>
                <button onClick={() => setShowAIBubble(false)}><X size={14} /></button>
              </div>
              <div className="ai-bubble-content">
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Describe what you want to generate..."
                  rows={3}
                />
                <div className="ai-quick-actions">
                  <button onClick={() => setAiPrompt('Generate a culturally relevant example')}>
                    Example
                  </button>
                  <button onClick={() => setAiPrompt('Rephrase this for children')}>
                    Simplify
                  </button>
                  <button onClick={() => setAiPrompt('Make this more engaging')}>
                    Enhance
                  </button>
                </div>
                <button
                  className="ai-generate-btn"
                  onClick={handleAIGenerate}
                  disabled={isAIGenerating || !aiPrompt.trim()}
                >
                  {isAIGenerating ? (
                    <>
                      <Loader2 size={16} className="spinning" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 size={16} />
                      Generate
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
          <div className="export-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowExportModal(false)}>
              <X size={20} />
            </button>

            <div className="export-header">
              <Download size={24} />
              <div>
                <h2>Export Worksheet</h2>
                <p>"{templateTitle}"</p>
              </div>
            </div>

            <div className="export-options">
              <h4>Choose Format</h4>

              <div className="export-grid">
                <button className="export-option-btn">
                  <Printer size={24} />
                  <span>PDF (Print)</span>
                  <small>High quality for printing</small>
                </button>

                <button className="export-option-btn">
                  <FileText size={24} />
                  <span>PDF (Fillable)</span>
                  <small>Interactive form fields</small>
                </button>

                <button className="export-option-btn">
                  <Image size={24} />
                  <span>PNG / JPG</span>
                  <small>Image for sharing</small>
                </button>

                <button className="export-option-btn">
                  <Link2 size={24} />
                  <span>Web Form</span>
                  <small>Shareable online link</small>
                </button>

                <button className="export-option-btn">
                  <FileSpreadsheet size={24} />
                  <span>Google Docs</span>
                  <small>Edit in Google Docs</small>
                </button>

                <button className="export-option-btn">
                  <FileDown size={24} />
                  <span>Word Document</span>
                  <small>Microsoft Word format</small>
                </button>
              </div>
            </div>

            <div className="export-footer">
              <button className="btn-outline" onClick={() => setShowExportModal(false)}>Cancel</button>
              <button className="btn-primary">
                <Download size={16} />
                Export
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Versions Modal */}
      {showVersionsModal && (
        <div className="modal-overlay" onClick={() => setShowVersionsModal(false)}>
          <div className="versions-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowVersionsModal(false)}>
              <X size={20} />
            </button>

            <div className="versions-header">
              <History size={24} />
              <div>
                <h2>Version History</h2>
                <p>Track and restore previous versions</p>
              </div>
            </div>

            <div className="versions-list">
              <button className="save-version-btn" onClick={saveVersion}>
                <Plus size={16} />
                Save Current Version
              </button>

              {versions.length === 0 ? (
                <div className="no-versions">
                  <History size={32} />
                  <p>No saved versions yet</p>
                  <small>Save versions to track changes over time</small>
                </div>
              ) : (
                versions.map((version, index) => (
                  <div key={version.id} className="version-item">
                    <div className="version-info">
                      <span className="version-number">Version {index + 1}</span>
                      <span className="version-date">
                        {new Date(version.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <button className="restore-btn">Restore</button>
                  </div>
                )).reverse()
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TemplateEditorPage;
