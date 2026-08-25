"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaFilter, FaExpand, FaPalette, FaCalendar, FaRuler, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { drawingsData, drawingCategories, mediumFilters } from "@/data/drawings";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedMedium, setSelectedMedium] = useState("All");
  const [selectedDrawing, setSelectedDrawing] = useState(null);
  const [currentImageIndices, setCurrentImageIndices] = useState({});

  const filteredDrawings = drawingsData.filter((drawing) => {
    const categoryMatch = selectedCategory === "All" || drawing.category === selectedCategory;
    const mediumMatch = selectedMedium === "All" || drawing.medium === selectedMedium;
    return categoryMatch && mediumMatch;
  });

  const handlePreviousImage = (drawingId, e) => {
    e.stopPropagation();
    setCurrentImageIndices(prev => {
      const drawing = drawingsData.find(d => d.id === drawingId);
      const currentIndex = prev[drawingId] || 0;
      const newIndex = currentIndex === 0 ? drawing.images.length - 1 : currentIndex - 1;
      return { ...prev, [drawingId]: newIndex };
    });
  };

  const handleNextImage = (drawingId, e) => {
    e.stopPropagation();
    setCurrentImageIndices(prev => {
      const drawing = drawingsData.find(d => d.id === drawingId);
      const currentIndex = prev[drawingId] || 0;
      const newIndex = currentIndex === drawing.images.length - 1 ? 0 : currentIndex + 1;
      return { ...prev, [drawingId]: newIndex };
    });
  };

  const getCurrentImage = (drawing) => {
    const currentIndex = currentImageIndices[drawing.id] || 0;
    return drawing.images[currentIndex];
  };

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

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    })
  };

  return (
    <section id="gallery" className="gallery-section">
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
            Creative Side
          </motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            My <span className="highlight">Drawings</span> & Sketches
          </motion.h2>
          <motion.div className="divider" variants={itemVariants}></motion.div>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="gallery-filters"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="filter-group">
            <div className="filter-header">
              <FaFilter className="filter-icon" />
              <span>Category</span>
            </div>
            <div className="filter-buttons">
              {drawingCategories.map((category) => (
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
          </div>

          <div className="filter-group">
            <div className="filter-header">
              <FaPalette className="filter-icon" />
              <span>Medium</span>
            </div>
            <div className="filter-buttons">
              {mediumFilters.map((medium) => (
                <button
                  key={medium}
                  onClick={() => setSelectedMedium(medium)}
                  className={`filter-button ${
                    selectedMedium === medium ? "active" : ""
                  }`}
                >
                  {medium}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="gallery-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <AnimatePresence mode="wait">
            {filteredDrawings.map((drawing) => (
              <motion.article
                key={drawing.id}
                className="gallery-item"
                variants={itemVariants}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="drawing-image" onClick={() => setSelectedDrawing(drawing)}>
                  <div className="image-slider">
                    <AnimatePresence initial={false} mode="wait">
                      <motion.div
                        key={currentImageIndices[drawing.id] || 0}
                        className="slide-image"
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: "spring", stiffness: 300, damping: 30 },
                          opacity: { duration: 0.2 },
                          scale: { duration: 0.2 }
                        }}
                      >
                        <Image
                          src={getCurrentImage(drawing)}
                          alt={drawing.title}
                          width={400}
                          height={300}
                          className="drawing-img"
                          loading="lazy"
                          quality={85}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Navigation Buttons */}
                  {drawing.images.length > 1 && (
                    <>
                      <button
                        className="slider-nav prev"
                        onClick={(e) => handlePreviousImage(drawing.id, e)}
                        aria-label="Previous image"
                      >
                        <FaChevronLeft />
                      </button>
                      <button
                        className="slider-nav next"
                        onClick={(e) => handleNextImage(drawing.id, e)}
                        aria-label="Next image"
                      >
                        <FaChevronRight />
                      </button>
                    </>
                  )}

                  {/* Image Indicators */}
                  {drawing.images.length > 1 && (
                    <div className="image-indicators">
                      {drawing.images.map((_, index) => (
                        <button
                          key={index}
                          className={`indicator ${(currentImageIndices[drawing.id] || 0) === index ? 'active' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndices(prev => ({ ...prev, [drawing.id]: index }));
                          }}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}

                  <div className="drawing-overlay">
                    <button className="expand-button" aria-label="View full size">
                      <FaExpand />
                    </button>
                  </div>
                </div>

                <div className="drawing-content">
                  <h3 className="drawing-title">{drawing.title}</h3>
                  <p className="drawing-description">{drawing.description}</p>
                  
                  <div className="drawing-meta">
                    <div className="meta-item">
                      <FaPalette className="meta-icon" />
                      <span>{drawing.medium}</span>
                    </div>
                    <div className="meta-item">
                      <FaCalendar className="meta-icon" />
                      <span>{drawing.date}</span>
                    </div>
                    <div className="meta-item">
                      <FaRuler className="meta-icon" />
                      <span>{drawing.dimensions}</span>
                    </div>
                  </div>

                  <div className="drawing-tags">
                    <span className="tag">{drawing.category}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredDrawings.length === 0 && (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No drawings found matching the selected filters.</p>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedDrawing && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDrawing(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="lightbox-close"
                onClick={() => setSelectedDrawing(null)}
                aria-label="Close lightbox"
              >
                ×
              </button>
              <div className="lightbox-image">
                <Image
                  src={getCurrentImage(selectedDrawing)}
                  alt={selectedDrawing.title}
                  width={800}
                  height={600}
                  quality={90}
                />
              </div>
              <div className="lightbox-info">
                <h3>{selectedDrawing.title}</h3>
                <p>{selectedDrawing.description}</p>
                <div className="lightbox-meta">
                  <span><strong>Medium:</strong> {selectedDrawing.medium}</span>
                  <span><strong>Year:</strong> {selectedDrawing.date}</span>
                  <span><strong>Size:</strong> {selectedDrawing.dimensions}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}