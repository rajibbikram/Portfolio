'use client';

import { useState } from 'react';
import Image from "next/image";
import { motion } from 'framer-motion';
import { personalData } from '@/data/personal';
import { experienceData, educationData } from '@/data/experience';
import { skillsData } from '@/data/skills';
import { FaMapMarkerAlt, FaEnvelope, FaBriefcase, FaGraduationCap, FaCode, FaDatabase, FaServer, FaToolbox } from 'react-icons/fa';

const About = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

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

  const stats = [
    { label: "Years Experience", value: "N/N", icon: <FaBriefcase /> },
    { label: "Projects Completed", value: "15+", icon: <FaCode /> },
    { label: "Technologies", value: "20+", icon: <FaToolbox /> },
    { label: "Happy Clients", value: "10+", icon: <FaDatabase /> },
  ];

  const getCategoryIcon = (categoryName) => {
    const icons = {
      "Frontend": <FaCode />,
      "Backend": <FaServer />,
      "Tools & Others": <FaToolbox />,
    };
    return icons[categoryName] || <FaCode />;
  };

  return (
    <section className="about-section" id="about">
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
            About Me
          </motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            Passionate About Creating{" "}
            <span className="highlight">Digital Excellence</span>
          </motion.h2>
          <motion.div className="divider" variants={itemVariants}></motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="stats-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bio Section */}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <p className="about-description">
              {personalData.bio}
            </p>
            <p className="about-description">
              I specialize in building modern, responsive web applications using React, Next.js, and other cutting-edge technologies.
              With a strong foundation in both frontend and backend development, I bring ideas to life with clean, efficient code
              and attention to detail.
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div className="contact-info" variants={itemVariants}>
            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-details">
                <span className="contact-label">Location</span>
                <span className="contact-value">{personalData.location}</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-details">
                <span className="contact-label">Email</span>
                <a
                  href={`mailto:${personalData.email}`}
                  className="contact-value"
                >
                  {personalData.email}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          className="skills-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 className="skills-title" variants={itemVariants}>
            Technical Skills
          </motion.h3>
          <motion.div className="skills-grid" variants={containerVariants}>
            {skillsData.categories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                className="skill-category"
                variants={itemVariants}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {getCategoryIcon(category.name)}
                  </div>
                  <h4 className="category-name">{category.name}</h4>
                </div>
                <div className="category-skills">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="skill-pill">
                      {skill.name}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Experience & Education */}
        <motion.div
          className="timeline-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div className="timeline-column" variants={itemVariants}>
            <h3 className="timeline-title">
              <FaBriefcase /> Experience
            </h3>
            <div className="timeline">
              {experienceData.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4 className="timeline-role">{exp.title}</h4>
                    <p className="timeline-company">{exp.company}</p>
                    <p className="timeline-period">{exp.period}</p>
                    <p className="timeline-description">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="timeline-column" variants={itemVariants}>
            <h3 className="timeline-title">
              <FaGraduationCap /> Education
            </h3>
            <div className="timeline">
              {educationData.map((edu, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4 className="timeline-role">{edu.degree}</h4>
                    <p className="timeline-company">{edu.institution}</p>
                    <p className="timeline-period">{edu.period}</p>
                    <p className="timeline-description">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
