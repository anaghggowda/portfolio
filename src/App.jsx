import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [showPhoto, setShowPhoto] = useState(false)
  const [showName, setShowName] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [expandedImage, setExpandedImage] = useState(null)

  // Portfolio configuration
  const githubProfile = 'https://github.com/anaghggowda'
  const contactEmail = 'anaghggowda@gmail.com'
  
  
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

    // Show about section after 6 seconds
    const aboutTimer = setTimeout(() => {
      setShowAbout(true)
    }, 2800)

    return () => {
      clearTimeout(photoTimer)
      clearTimeout(nameTimer)
      clearTimeout(aboutTimer)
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
      title: 'PetCart ',
      description: 'Online PetProduct Shopping Website',
      image: '/Gemini_Generated_Image_y7o1rpy7o1rpy7o1.png',
      githubLink: '',
     fullDescription: `


A full-stack e-commerce web application developed to provide a seamless online shopping experience for pet products.
The project is built using HTML, CSS, and JavaScript for the front end, and PHP with SQL for the back end.

It supports all essential e-commerce functionalities including:

• User registration and secure login
• Browsing pet products by category
• Dynamic product listing with details and pricing
• Adding products to cart and managing cart items
• Order placement and basic checkout flow
• Backend data management using SQL database

The project demonstrates strong understanding of frontend web design, client-side scripting, server-side programming, database integration, and end-to-end application flow in a real-world online shopping system.


`,

      images: ['Screenshot 2026-02-08 121908.png', '/Screenshot 2026-02-08 121954.png', '/Screenshot 2026-02-08 122020.png'],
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
            <div className="project-detail-header">
              <h1 className="project-detail-title">{selectedProject.title}</h1>
              {selectedProject.id !== 3 && (
                <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer" className="github-button">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              )}
            </div>
            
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
              {/* <div className={`image-placeholder ${showPhoto ? 'visible' : ''}`}>
                <img src="/profilepic.jpg" alt="Profile" className="profile-image" />
               
              </div> */}
              <div className={`name-container ${showName ? 'visible' : ''}`}>
                <h1 className="name-title">Anagh G Gowda</h1>
                
                {/* About Me Section */}
                <div className={`about-me-section ${showAbout ? 'visible' : ''}`}>
                  <p className="about-text">
                    Full Stack Developer | Problem Solver | Tech Enthusiast
                  </p>
                  <p className="about-description">
                    Passionate about building scalable systems and crafting elegant solutions to complex problems.
                    Specialized in  Java full Stack, JavaScript, and modern web technologies.
                  </p>
                  
                  {/* Social Links */}
                  <div className="social-links">
                    <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="social-link github-link" title="GitHub">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a href={`mailto:${contactEmail}`} className="social-link email-link" title="Email">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </a>
                  </div>
                </div>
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

      {/* Skills Section */}
      <section className="skills-section">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Languages</h3>
            <div className="skill-tags">
              <span className="skill-tag">Java</span>
              <span className="skill-tag">C</span>
              <span className="skill-tag">JavaScript</span>
              
            </div>
          </div>
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-tags">
              <span className="skill-tag">HTML/CSS</span>
              <span className="skill-tag">Responsive Design</span>
              <span className="skill-tag">Animation</span>
            </div>
          </div>
          <div className="skill-category">
            <h3>Backend & Tools</h3>
            <div className="skill-tags">
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">JDBC</span>
              {/* <span className="skill-tag">Git</span>
              <span className="skill-tag">Linux</span> */}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <h2>Let's Connect</h2>
        <p>I'm always interested in hearing about new projects and opportunities.</p>
        <div className="contact-buttons">
          <a href={`mailto:${contactEmail}`} className="contact-btn email-btn">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            Email Me
          </a>
          <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="contact-btn github-btn">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Anagh. Built with React and passion for clean code.</p>
      </footer>
    </div>
  )
}

export default App
