"use client";

import { motion } from "framer-motion";
import { FaCode, FaServer, FaPalette, FaRocket, FaCogs, FaMobileAlt } from "react-icons/fa";

const Services = () => {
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

  const services = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      description: "Building responsive, performant, and accessible user interfaces using React, Next.js, and modern CSS frameworks.",
      features: ["React/Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
    },
    {
      icon: <FaServer />,
      title: "Full Stack Development",
      description: "End-to-end web application development with robust backend systems, APIs, and database integration.",
      features: ["Node.js/Express", "MongoDB/PostgreSQL", "REST APIs", "Authentication"],
    },
    {
      icon: <FaPalette />,
      title: "UI Implementation",
      description: "Transforming designs into pixel-perfect, interactive interfaces with smooth animations and excellent UX.",
      features: ["Figma to Code", "Component Libraries", "Animations", "Design Systems"],
    },
    {
      icon: <FaRocket />,
      title: "Performance Optimization",
      description: "Optimizing web applications for speed, SEO, and user experience to ensure fast load times and high rankings.",
      features: ["Code Splitting", "Image Optimization", "SEO Best Practices", "Core Web Vitals"],
    },
    {
      icon: <FaCogs />,
      title: "API Integration",
      description: "Seamlessly integrating third-party APIs and services to extend functionality and connect with external systems.",
      features: ["REST/GraphQL", "Payment Gateways", "Social Media APIs", "Cloud Services"],
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile-First Development",
      description: "Creating mobile-first experiences that work flawlessly across all devices and screen sizes.",
      features: ["Responsive Design", "PWA Development", "Touch Optimization", "Cross-Platform"],
    },
  ];

  return (
    <section id="services" className="services-section">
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
            What I Do
          </motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            My <span className="highlight">Services</span>
          </motion.h2>
          <motion.div className="divider" variants={itemVariants}></motion.div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="services-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i} className="feature-item">
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
