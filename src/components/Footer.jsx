import React from 'react';
import { Terminal, Mail } from 'lucide-react';
import './Footer.css';

const GithubIcon = ({size=24}) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>);

const LinkedinIcon = ({size=24}) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Terminal className="logo-icon" size={28} />
            <span className="gradient-text footer-logo-text">Portfolio</span>
          </div>
          <p className="footer-slogan">Full Stack Developer | Flutter & Java Backend Systems</p>
          <div className="social-links" style={{ justifyContent: 'center' }}>
            <a href="https://github.com/harishbabu17081-lab" target="_blank" rel="noreferrer" className="social-icon" title="GitHub"><GithubIcon size={18} /></a>
            <a href="https://www.linkedin.com/in/harish-babu-b73005280/" target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn"><LinkedinIcon size={18} /></a>
            <a href="mailto:harishbabu17081@gmail.com" className="social-icon" title="Email"><Mail size={18} /></a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Harish Babu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
