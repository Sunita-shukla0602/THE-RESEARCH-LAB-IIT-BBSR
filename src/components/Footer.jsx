import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Code, Briefcase, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Research Lab</h3>
          <p className="footer-text">
            Advancing research in Artificial Intelligence, Large Language Models, and Efficient Computing at the
            Indian Institute of Technology Bhubaneswar.
          </p>
          <div className="social-links">
            <a href="https://github.com" className="social-icon" aria-label="Code repository"><Code size={20} /></a>
            <a href="#" className="social-icon" aria-label="Contact"><MessageCircle size={20} /></a>
            <a href="#" className="social-icon" aria-label="Collaboration"><Briefcase size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-title small">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/research">Research Areas</Link></li>
            <li><Link to="/publications">Publications</Link></li>
            <li><Link to="/opportunities">Join the Lab</Link></li>
            <li><Link to="/news">Latest News</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title small">Contact Us</h4>
          <ul className="contact-info">
            <li><MapPin size={16} className="contact-icon" /> School of Electrical Sciences, IIT Bhubaneswar</li>
            <li><Mail size={16} className="contact-icon" /> ai-llm-lab@iitbbs.ac.in</li>
            <li><Phone size={16} className="contact-icon" /> +91-674-XXX-XXXX</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Research Lab, IIT Bhubaneswar. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
