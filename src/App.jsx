import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [showPhoto, setShowPhoto] = useState(false)
  const [showName, setShowName] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [expandedImage, setExpandedImage] = useState(null)

  useEffect(() => {
    // Show photo after 2.5 seconds
    const photoTimer = setTimeout(() => {
      setShowWelcome(false)
      setShowPhoto(true)
    }, 1500)

    // Show name after 5 seconds
    const nameTimer = setTimeout(() => {
      setShowName(true)
    }, 2000)

    return () => {
      clearTimeout(photoTimer)
      clearTimeout(nameTimer)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('.hero-section')
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect()
        if (rect.bottom < window.innerHeight * 0.5) {
          setShowProjects(true)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const projects = [
    {
      id: 1,
      title: 'Git',
      description: 'Clone of Git using C language',
      image: '/project1.png',
     fullDescription: `
A full Git-like version control system built entirely from scratch using the C programming language.
It supports all essential version control operations including:

• Initializing a repository (git init)
• Tracking files using custom blob objects
• Generating SHA-1 hashes for file integrity
• Staging changes (git add)
• Creating commits with proper metadata
• Cloning a remote repository structure

The project demonstrates deep understanding of file systems, hashing algorithms, pointers, data structures, and how real-world VCS tools like Git store and manage data internally.
`,

      images: ['/p1-1.png', '/p1-2.png', '/p1-3.png'],
    },
    {
      id: 2,
      title: 'Multiplayer Chess Game',
      description: 'A multiplayer chess game using socket programming',
      image: '/project2.avif',
      fullDescription: `
A real-time multiplayer chess game built using socket programming for seamless online gameplay.
Features a complete implementation of chess rules and networking protocols including:

• Real-time game synchronization between players
• Move validation and legal move checking
• Socket programming for client-server communication
• Live game updates 
• Checkmate  detection
• Player authentication and game state managements
• Responsive user interface for optimal gameplay experience
• Support for multiple concurrent games

The project demonstrates expertise in network programming, game logic implementation, and creating interactive multiplayer applications with proper state management.
`,
      images: ['/p2-1.png', '/p2-2.png', '/p2-3.png'],
    },
    {
      id: 3,
      title: 'Fake News Detection Model',
      description: 'Logistic Regression model to detect fake news',
      image: '/project3.jpg',
      fullDescription: `
A machine learning model built using Logistic Regression to accurately classify news articles as real or fake.
This NLP project implements comprehensive data processing and analysis techniques including:

• Data collection and preprocessing from multiple news sources
• Text tokenization and feature extraction
• TF-IDF vectorization for text representation
• Logistic Regression model training and optimization
• Model evaluation with precision, recall, and F1-score metrics
• Cross-validation for robust performance assessment
• Handling class imbalance in dataset
• Real-time news classification capabilities
• Achieved high accuracy ~95% 

The project demonstrates strong understanding of machine learning fundamentals, natural language processing, data preprocessing, and model evaluation techniques.
`,
      images: ['/p3-1.png', '/p3-2.png', '/p3-3.png'],
    },
  ]

  const handleProjectClick = (project) => {
    setSelectedProject(project)
    window.scrollTo(0, 0)
  }

  const handleBackClick = () => {
    setSelectedProject(null)
    // Scroll to projects section after a short delay to ensure state updates
    setTimeout(() => {
      const projectsSection = document.querySelector('.projects-section')
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  // Project Detail Page
  if (selectedProject) {
    return (
      <div className="app-container">
        {/* Fullscreen Image Modal */}
        {expandedImage && (
          <div className="fullscreen-modal" onClick={() => setExpandedImage(null)}>
            <div className="fullscreen-container">
              <img src={expandedImage} alt="Expanded" className="fullscreen-image" />
              <button className="close-fullscreen" onClick={() => setExpandedImage(null)}>✕</button>
            </div>
          </div>
        )}

        <section className="project-detail-section">
          <button className="back-button" onClick={handleBackClick} aria-label="Back">←</button>
          
          <div className="project-detail-content">
            <h1 className="project-detail-title">{selectedProject.title}</h1>
            
            <div className="project-detail-description">
              <p>{selectedProject.fullDescription}</p>
            </div>
            
            <div className="project-collage-section">
              <h2>Project Gallery</h2>
              <div className="project-collage">
                {selectedProject.images.map((img, index) => (
                  <div 
                    key={index} 
                    className="collage-item"
                    onClick={() => setExpandedImage(img)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img src={img} alt={`${selectedProject.title} ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="app-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          {/* Welcome Text */}
          {showWelcome && (
            <div className="welcome-container">
              <h1 className="welcome-text">Welcome Recruiters</h1>
             <image src="/prime"></image>
            </div>
          )}

          {/* Photo and Name */}
          {!showWelcome && (
            <div className={`content-wrapper ${showPhoto ? 'show' : ''}`}>
              <div className={`image-placeholder ${showPhoto ? 'visible' : ''}`}>
                <img src="/profilepic.jpg" alt="Profile" className="profile-image" />
               
              </div>
              <div className={`name-container ${showName ? 'visible' : ''}`}>
                <h1 className="name-title">PUNITH</h1>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section className={`projects-section ${showProjects ? 'visible' : ''}`}>
        <div className="projects-header">
          <h2>Featured Projects</h2>
        </div>
        <div className="projects-container">
          <div className="projects-scroll">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="project-card"
                onClick={() => handleProjectClick(project)}
                style={{ cursor: 'pointer' }}
              >
                <div className="project-image-placeholder">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
