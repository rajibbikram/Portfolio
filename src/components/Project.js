"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt, FaFilter } from "react-icons/fa";
import { projectsData, projectCategories } from "@/data/projects";

export default function Project() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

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
    <section id="projects" className="projects-section">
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
            My Work
          </motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            Featured <span className="highlight">Projects</span>
          </motion.h2>
          <motion.div className="divider" variants={itemVariants}></motion.div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="filter-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="filter-header">
            <FaFilter className="filter-icon" />
            <span>Filter by category</span>
          </div>
          <div className="filter-buttons">
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-button ${
                  selectedCategory === category ? "active" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                className="project-card"
                variants={itemVariants}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Project Image */}
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="project-img"
                    loading="lazy"
                    quality={85}
                  />
                  <div className="project-overlay">
                    <div className="overlay-content">
                      <span className="status-badge">
                        {project.status === "completed" ? "Completed" : "In Progress"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {/* Technologies */}
                  <div className="project-technologies">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span key={i} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="tech-tag more">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="project-features">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <span key={i} className="feature-item">
                        • {feature}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="project-links">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link github"
                      aria-label={`View GitHub repository for ${project.title}`}
                    >
                      <FaGithub aria-hidden="true" />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
