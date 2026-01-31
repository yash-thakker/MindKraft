import { useNavigate } from 'react-router-dom';
import { Sparkles, Tag, DollarSign, ArrowRight, Star } from 'lucide-react';
import { stats } from '../data/dummyData';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-badge">
        <Sparkles size={16} />
        AI Powered Therapy Worksheets
      </div>

      <h1>
        Create Meaningful<br />
        <span>Homework</span> for Your Clients
      </h1>

      <p className="hero-subtitle">
        Customizable worksheets, learning modules, and therapy tools designed for
        mental health professionals. Tailor content for children or adults with just a few
        clicks.
      </p>

      <div className="hero-buttons">
        <button className="btn btn-primary" onClick={() => navigate('/templates')}>
          Start Creating
          <ArrowRight size={18} />
        </button>
        <button className="btn btn-outline" onClick={() => navigate('/templates')}>
          Browse Templates
        </button>
      </div>

      <div className="hero-links">
        <a href="#marketplace" className="hero-link">
          <Tag size={16} />
          Sell your templates
        </a>
        <a href="#marketplace" className="hero-link">
          <DollarSign size={16} />
          Earn when others use your work
        </a>
      </div>

      <div className="stats">
        {stats.map((stat, index) => (
          <div key={index} className="stat">
            <div className="stat-value">
              {stat.value}
              {stat.star && <Star size={20} fill="currentColor" style={{ marginLeft: 4, verticalAlign: 'middle' }} />}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
