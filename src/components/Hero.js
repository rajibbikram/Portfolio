"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight, FaEnvelope } from "react-icons/fa";
import { personalData } from "@/data/personal";

const Hero = () => {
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
    <section id="hero" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Profile Image */}
          <motion.div className="hero-image" variants={itemVariants}>
            <div className="image-wrapper">
              <Image
                src={personalData.avatar}
                alt={personalData.name}
                width={400}
                height={400}
                priority
                className="profile-img"
                quality={90}
              />
              <div className="image-glow"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.div className="hero-badge" variants={itemVariants}>
              <span className="badge-dot"></span>
              <span>Available for work</span>
            </motion.div>

            <motion.h1 className="hero-title" variants={itemVariants}>
              Hi, I'm{" "}
              <span className="gradient-text">{personalData.name}</span>
            </motion.h1>

            <motion.p className="hero-subtitle" variants={itemVariants}>
              {personalData.title}
            </motion.p>

            <motion.p className="hero-description" variants={itemVariants}>
              {personalData.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="hero-cta" variants={itemVariants}>
              <a href="#projects" className="btn-primary" aria-label="View my projects">
                View Projects
                <FaArrowRight className="btn-icon" aria-hidden="true" />
              </a>
              <a
                href={personalData.resume}
                download
                className="btn-secondary"
                aria-label="Download resume"
              >
                <FaDownload className="btn-icon" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div className="hero-social" variants={itemVariants}>
              <a
                href="https://github.com/rajibbikram"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/rajib-bikram-shah-55b81326a"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                className="social-link"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div
            className="scroll-arrow"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <FaArrowRight />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;