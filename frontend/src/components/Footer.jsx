import { Leaf } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <div className="footer-logo-icon">
            <Leaf size={16} />
          </div>
          <span className="footer-logo-text">MindCraft</span>
        </div>

        <p className="footer-copyright">
          &copy; 2024 MindCraft Homework Studio. Designed for mental health professionals.
        </p>

        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#help">Help</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
