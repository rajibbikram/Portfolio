'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaArrowUp,
} from 'react-icons/fa';
import { personalData } from '@/data/personal';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/rajibbikram', icon: <FaGithub /> },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rajib-bikram-shah-55b81326a',
    icon: <FaLinkedin />,
  },
  { name: 'Facebook', href: 'https://www.facebook.com/rajib.thakure', icon: <FaFacebook /> },
  { name: 'Instagram', href: 'https://www.instagram.com/rajib.thakure', icon: <FaInstagram /> },
  { name: 'Email', href: `mailto:${personalData.email}`, icon: <FaEnvelope /> },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <footer className="site-footer">
        <div className="footer-content">
          {/* Logo */}
          <div className="footer-brand">
            <h3 className="footer-logo">{personalData.name}</h3>
            <p className="footer-tagline">Frontend Developer</p>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label={`Visit ${social.name} profile`}
              >
                <span aria-hidden="true">{social.icon}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="footer-bottom">
            <p>© {year} {personalData.name}. All rights reserved.</p>
            <small>Built with Next.js, Tailwind CSS & Framer Motion</small>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <motion.button
        className={`back-to-top ${isVisible ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
      >
        <FaArrowUp />
      </motion.button>
    </>
  );
}
