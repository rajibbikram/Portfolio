"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { personalData } from "@/data/personal";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/rajibbikram",
    icon: <FaGithub />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rajib-bikram-shah-55b81326a",
    icon: <FaLinkedin />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/rajib.thakure",
    icon: <FaFacebook />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/rajib.thakure",
    icon: <FaInstagram />,
  },
];

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    try {
      // Using Web3Forms for static site email
      const formData = new FormData(e.target);
      formData.append("access_key", "ad4e38a5-af9d-41c3-8c32-24fb066245ea");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Something went wrong.");
      }

      setStatus({
        state: "success",
        message: "Thanks! Your message has been sent.",
      });
      e.target.reset();
    } catch (err) {
      setStatus({
        state: "error",
        message: err.message || "Failed to send message.",
      });
    }
  };

  const isLoading = status.state === "loading";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span className="section-subtitle" variants={itemVariants}>
            Get In Touch
          </motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            Let's Work <span className="highlight">Together</span>
          </motion.h2>
          <motion.div className="divider" variants={itemVariants}></motion.div>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Info */}
          <motion.div
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.p className="contact-intro" variants={itemVariants}>
              Have a project in mind or want to chat? Feel free to reach out through
              any of these channels. I'm always open to discussing new projects and
              ideas.
            </motion.p>

            <motion.div className="contact-details" variants={itemVariants}>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${personalData.email}`}>
                    {personalData.email}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${personalData.phone}`}>
                    {personalData.phone}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Location</span>
                  <span>{personalData.location}</span>
                </div>
              </div>
            </motion.div>

            <motion.div className="social-links" variants={itemVariants}>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={`Visit ${social.name} profile`}
                >
                  <span aria-hidden="true">{social.icon}</span>
                </a>
              ))}
            </motion.div>

            <motion.div className="resume-download" variants={itemVariants}>
              <a
                href={personalData.resume}
                download
                className="resume-link"
                aria-label="Download resume as PDF"
              >
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div className="form-field" variants={itemVariants}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                required
                disabled={isLoading}
              />
            </motion.div>

            <motion.div className="form-field" variants={itemVariants}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                disabled={isLoading}
              />
            </motion.div>

            <motion.div className="form-field" variants={itemVariants}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                disabled={isLoading}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="contact-submit"
              disabled={isLoading}
              variants={itemVariants}
            >
              {isLoading ? "Sending..." : "Send Message"}
            </motion.button>

            {status.state === "success" && (
              <motion.p
                className="form-status form-status-success"
                role="status"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {status.message}
              </motion.p>
            )}
            {status.state === "error" && (
              <motion.p
                className="form-status form-status-error"
                role="alert"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {status.message}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
