import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="copyright">
            © {currentYear} VectorVic Tech. All rights reserved.
          </p>
          <div className="social-links">
            {/* Update with VectorVic Tech LinkedIn / custom email once created */}
            <a
              href="https://www.linkedin.com/in/victor-osita-egbe"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/vectorvic11"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              GitHub
            </a>
            <a href="mailto:victorosita@vectorvictech.com" title="Email">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}