import { Store, Users, DollarSign, Upload, Percent, ArrowRight } from 'lucide-react';
import { marketplaceStats } from '../data/dummyData';

const iconMap = {
  Users: Users,
  DollarSign: DollarSign,
  Upload: Upload,
  Percent: Percent
};

function Marketplace() {
  return (
    <section id="marketplace" className="marketplace-section">
      <div className="marketplace-container">
        <div className="marketplace-content">
          <div className="marketplace-badge">
            <Store size={16} />
            Creator Marketplace
          </div>

          <h2>
            Share Your Expertise, <span>Earn Revenue</span>
          </h2>

          <p>
            Upload your custom worksheets, templates, and learning modules to our
            marketplace. When other therapists purchase your content, you earn money
            while helping the community.
          </p>

          <div className="marketplace-buttons">
            <button className="btn btn-primary">Start Selling</button>
            <button className="btn btn-outline">
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="marketplace-stats">
          {marketplaceStats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon];
            return (
              <div key={index} className="marketplace-stat">
                <div className="marketplace-stat-icon">
                  <IconComponent size={20} />
                </div>
                <div className="marketplace-stat-value">{stat.value}</div>
                <div className="marketplace-stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Marketplace;
