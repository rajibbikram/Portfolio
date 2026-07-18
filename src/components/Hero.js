"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Hero3D from "./Hero3D.js";
import "./hero.css";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero">

      {/* Aurora Background */}
      <div className="aurora aurora1"></div>
      <div className="aurora aurora2"></div>

      {/* Grid */}
      <div className="grid"></div>

      <div className="hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.span
            className="badge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .4 }}
          >
            👋 Welcome to my portfolio
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .5 }}
          >
            Hi,
            <br />

            I'm <span>Rajib Bikram Shah</span>

          </motion.h1>

          <div className="typing">

            <TypeAnimation
              sequence={[
                "Frontend Developer",
                1500,

                "React Developer",
                1500,

                "Next.js Developer",
                1500,

                "UI Designer",
                1500,

                "Creative Coder",
                1500,
              ]}
              wrapper="span"
              repeat={Infinity}
            />

          </div>

          <p>
            I build beautiful, responsive and interactive web applications
            using React, Next.js and modern frontend technologies with clean UI
            and smooth user experience.
          </p>

          <div className="buttons">

            <a href="#projects" className="primary">

              View Projects

              <FaArrowRight />

            </a>

            <a
              href="/RajibBikramShah.pdf"
              download
              className="secondary"
            >

              <FaDownload />

              Download CV

            </a>

          </div>

          <div className="socials">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <Hero3D />

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;