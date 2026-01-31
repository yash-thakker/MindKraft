import {
  Palette,
  Globe,
  Sparkles,
  Heart,
  Briefcase,
  Move,
  GraduationCap,
  Download
} from 'lucide-react';
import { features } from '../data/dummyData';

const iconMap = {
  Palette: Palette,
  Globe: Globe,
  Sparkles: Sparkles,
  Heart: Heart,
  Briefcase: Briefcase,
  Move: Move,
  GraduationCap: GraduationCap,
  Download: Download
};

function Features() {
  return (
    <section className="features-section">
      <h2>Everything You Need to Create</h2>
      <p className="features-subtitle">
        Powerful features designed specifically for mental health professionals
      </p>

      <div className="features-grid">
        {features.map(feature => {
          const IconComponent = iconMap[feature.icon];
          return (
            <div key={feature.id} className="feature-card">
              <div className={`feature-icon ${feature.color}`}>
                <IconComponent size={22} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Features;
