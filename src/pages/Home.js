import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaRocket, 
  FaUniversity, 
  FaGlobe, 
  FaQuoteLeft, 
  FaChevronLeft, 
  FaChevronRight,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { FaMicrosoft, FaGoogle, FaAws, FaLaptopCode, FaMicrochip, FaBitcoin } from 'react-icons/fa';
import '../styles/cta-wave.css';
import { 
  MdVerifiedUser, 
  MdSpeed, 
  MdSecurity,
  MdOutlineSchool,
  MdOutlineVerifiedUser,
  MdOutlineSecurity
} from 'react-icons/md';
import { 
  RiSecurePaymentLine,
  RiCustomerService2Line,
  RiTeamLine
} from 'react-icons/ri';
import { 
  BsFillShieldLockFill,
  BsCheckCircleFill
} from 'react-icons/bs';
import { 
  IoMdSchool,
  IoIosRocket,
  IoIosStats
} from 'react-icons/io';
import { 
  AiOutlineGlobal,
  AiOutlineSafety,
  AiOutlineClockCircle,
  AiOutlineCheckCircle
} from 'react-icons/ai';
import { HiOutlineDocumentSearch } from 'react-icons/hi';
import { BiSolidGraduation } from 'react-icons/bi';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Home.css';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Rajesh Kumar',
    role: 'Registrar, IIT Delhi',
    content: 'This platform has revolutionized how we handle certificate verification. The process is now 10x faster and completely secure. The blockchain integration ensures absolute trust in the verification process.',
    avatar: '👨‍🏫',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'HR Manager, TechCorp',
    content: 'We\'ve reduced our verification time by 90% since implementing this system. The accuracy is outstanding and the customer support is exceptional!',
    avatar: '👩‍💼',
    rating: 5
  },
  {
    id: 3,
    name: 'Amit Patel',
    role: 'Student, NIT Trichy',
    content: 'I got my certificates verified within minutes when applying for my master\'s degree abroad. Super easy to use and very reliable service!',
    avatar: '👨‍🎓',
    rating: 5
  },
  {
    id: 4,
    name: 'Dr. Meena Iyer',
    role: 'Director, ABC University',
    content: 'The analytics dashboard provides incredible insights into our certificate issuance and verification patterns. A game-changer for educational institutions.',
    avatar: '👩‍🏫',
    rating: 5
  },
  {
    id: 5,
    name: 'Rahul Verma',
    role: 'CTO, EduTech Solutions',
    content: 'Integration was seamless with our existing systems. The API documentation is thorough and the support team is always responsive.',
    avatar: '👨‍💻',
    rating: 4
  }
];

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <div className="home">
      {/* Header/Navbar */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container" style={{ maxWidth: '100%', padding: '0 2rem' }}>
          <div className="header-content" style={{ 
            maxWidth: '1440px',
            width: '100%',
            margin: '0 auto',
            padding: '0 1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '5rem'
          }}>
            <Link to="/" className="logo" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '1.5rem',
              fontWeight: '700',
              color: 'var(--primary-color)',
              textDecoration: 'none'
            }}>
              <FaBitcoin className="logo-icon" style={{ color: 'var(--accent-color)', fontSize: '1.75rem' }} />
              <span>AcademiaVerify</span>
            </Link>
            
            <div className={`nav-links ${isMenuOpen ? 'active' : ''}`} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem'
            }}>
              <Link to="/" className="nav-link active" style={{
                color: 'var(--primary-color)',
                fontWeight: '500',
                textDecoration: 'none',
                position: 'relative',
                padding: '0.5rem 0'
              }}>Home</Link>
              <a href="#features" className="nav-link" style={{
                color: 'var(--text-color)',
                fontWeight: '500',
                textDecoration: 'none',
                position: 'relative',
                padding: '0.5rem 0'
              }}>Features</a>
              <a href="#how-it-works" className="nav-link" style={{
                color: 'var(--text-color)',
                fontWeight: '500',
                textDecoration: 'none',
                position: 'relative',
                padding: '0.5rem 0'
              }}>How It Works</a>
              <a href="#testimonials" className="nav-link" style={{
                color: 'var(--text-color)',
                fontWeight: '500',
                textDecoration: 'none',
                position: 'relative',
                padding: '0.5rem 0'
              }}>Testimonials</a>
              <Link to="/verify" className="nav-link" style={{
                color: 'var(--text-color)',
                fontWeight: '500',
                textDecoration: 'none',
                position: 'relative',
                padding: '0.5rem 0'
              }}>Verify Now</Link>
              <div className="nav-buttons" style={{
                display: 'flex',
                gap: '1rem',
                marginLeft: '1rem'
              }}>
                <Link to="/login" className="btn btn-outline btn-small" style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.375rem',
                  border: '1px solid var(--border-color)',
                  background: 'transparent',
                  color: 'var(--text-color)',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.2s ease-in-out'
                }}>Login</Link>
                <Link to="/register" className="btn btn-primary btn-small" style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.375rem',
                  background: 'var(--primary-color)',
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.2s ease-in-out'
                }}>Get Started</Link>
              </div>
            </div>
            
            <button 
              className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                padding: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <span style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: 'var(--text-color)',
                margin: '6px 0',
                transition: 'all 0.3s ease'
              }}></span>
              <span style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: 'var(--text-color)',
                margin: '6px 0',
                transition: 'all 0.3s ease'
              }}></span>
              <span style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: 'var(--text-color)',
                margin: '6px 0',
                transition: 'all 0.3s ease'
              }}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-text"
            >
              <h1>
                <span className="highlight"> OCR And Blockchain-Powered</span> Certificate
                <br /> Verification System
              </h1>
              <p className="hero-subtitle">
                Empowering institutions and employers with instant, tamper-proof certificate 
                verification powered by blockchain technology. Ensure authenticity with just a click.
              </p>
              <div className="hero-buttons">
                <Link to="/verify" className="btn btn-primary btn-large">
                  <HiOutlineDocumentSearch className="btn-icon" />
                  Verify Now
                </Link>
                <a href="#how-it-works" className="btn btn-outline btn-large">
                  <IoIosRocket className="btn-icon" />
                  How It Works
                </a>
              </div>
              <div className="trust-badges">
                <div className="trust-badge">
                  <MdOutlineSecurity />
                  <span>100% Secure</span>
                </div>
                <div className="trust-badge">
                  <AiOutlineClockCircle />
                  <span>Instant Verification</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
            
      {/* Trusted By Section */}
      <section className="trusted-by">
        <div className="container">
          <p className="trusted-by-text">Trusted by leading institutions and companies worldwide</p>
          <div className="trusted-logos">
            <div className="logo-item">
              <FaMicrosoft className="logo-icon" />
              <span>Microsoft</span>
            </div>
            <div className="logo-item">
              <FaGoogle className="logo-icon" />
              <span>Google</span>
            </div>
            <div className="logo-item">
              <FaAws className="logo-icon" />
              <span>AWS</span>
            </div>
            <div className="logo-item">
              <FaLaptopCode className="logo-icon" />
              <span>IBM</span>
            </div>
            <div className="logo-item">
              <FaMicrochip className="logo-icon" />
              <span>Intel</span>
            </div>
          </div>
          
          <div className="partners-showcase">
            <div className="partner-card">
              <div className="partner-logo">
                <FaUniversity />
              </div>
              <h4>Top Universities</h4>
              <p>Leading educational institutions trust our platform for secure certificate management.</p>
            </div>
            <div className="partner-card">
              <div className="partner-logo">
                <RiTeamLine />
              </div>
              <h4>Enterprise Partners</h4>
              <p>Global corporations rely on our verification system for hiring and compliance.</p>
            </div>
            <div className="partner-card">
              <div className="partner-logo">
                <BiSolidGraduation />
              </div>
              <h4>Students & Alumni</h4>
              <p>Millions of students and professionals use our platform to verify their credentials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Why Choose Us</span>
            <h2>Revolutionary Certificate Verification</h2>
            <p>Experience the future of credential verification with our cutting-edge blockchain platform</p>
          </div>
          
          <div className="feature-grid">
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="feature-icon">
                <FaBitcoin />
              </div>
              <h3>Blockchain Secured</h3>
              <p>Each certificate is cryptographically hashed and stored on an immutable blockchain, ensuring complete security and preventing any possibility of tampering or forgery.</p>
              <a href="#" className="feature-link">Learn more →</a>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="feature-icon">
                <MdSpeed />
              </div>
              <h3>Lightning Fast</h3>
              <p>Verify certificates in seconds with our optimized verification process. Our distributed architecture ensures high availability and low latency globally.</p>
              <a href="#" className="feature-link">Learn more →</a>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="feature-icon">
                <MdSecurity />
              </div>
              <h3>Military-Grade Security</h3>
              <p>Enterprise-grade encryption, multi-factor authentication, and zero-trust architecture protect your data at every level of our platform.</p>
              <a href="#" className="feature-link">Learn more →</a>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="feature-icon">
                <RiSecurePaymentLine />
              </div>
              <h3>Cost Effective</h3>
              <p>Reduce administrative costs by up to 80% while improving efficiency. Our transparent pricing scales with your needs.</p>
              <a href="#" className="feature-link">View pricing →</a>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="feature-icon">
                <FaGlobe />
              </div>
              <h3>Global Recognition</h3>
              <p>Trusted by leading institutions and employers in over 50 countries. Our verification is the global standard for credential authentication.</p>
              <a href="#" className="feature-link">See our partners →</a>
            </motion.div>
            
            <motion.div 
              className="feature-card"
              whileHover={{ y: -10, boxShadow: '0 20px 30px rgba(0,0,0,0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="feature-icon">
                <BsFillShieldLockFill />
              </div>
              <h3>Privacy First</h3>
              <p>We're fully compliant with GDPR, CCPA, and other global privacy regulations. Your data belongs to you, and we keep it that way.</p>
              <a href="#" className="feature-link">Read our privacy policy →</a>
            </motion.div>
          </div>
          
          <div className="features-cta">
            <h3>Ready to transform your verification process?</h3>
            <p>Join thousands of organizations that trust our platform for secure, instant credential verification.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">Request a Demo</Link>
              <a href="#how-it-works" className="btn btn-outline">See How It Works</a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our Process</span>
            <h2>How It Works</h2>
            <p>Simple, secure, and efficient certificate verification in just a few steps</p>
          </div>
          
          <div className="process-container">
            <div className="steps-container">
              <motion.div 
                className="step active"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Upload or Enter Details</h3>
                  <p>Upload the certificate document or enter the unique verification ID. Our system supports multiple file formats including PDF, JPG, and PNG.</p>
                  <ul className="step-features">
                    <li>Drag & drop interface</li>
                    <li>Batch upload support</li>
                    <li>Mobile-friendly</li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div 
                className="step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Smart Processing</h3>
                  <p>Our AI-powered system analyzes the document, extracts relevant information, and validates its authenticity against our blockchain records.</p>
                  <ul className="step-features">
                    <li>AI-powered data extraction</li>
                    <li>Blockchain verification</li>
                    <li>Fraud detection</li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div 
                className="step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Instant Verification</h3>
                  <p>Within seconds, receive a comprehensive verification report showing the certificate's authenticity, issue date, and other relevant details.</p>
                  <ul className="step-features">
                    <li>Real-time results</li>
                    <li>Detailed verification report</li>
                    <li>Blockchain transaction ID</li>
                  </ul>
                </div>
              </motion.div>
              
              <motion.div 
                className="step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Download & Share</h3>
                  <p>Download the verification report or share it directly with employers, institutions, or other parties that require proof of verification.</p>
                  <ul className="step-features">
                    <li>PDF/PNG export</li>
                    <li>Shareable links</li>
                    <li>API integration</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
          
          <div className="process-cta">
            <div className="process-cta-content">
              <h3>Ready to experience the future of certificate verification?</h3>
              <p>Join thousands of organizations that trust our platform for secure, instant credential verification.</p>
              <div className="cta-buttons">
                <Link to="/verify" className="btn btn-primary">Try It Now - It's Free</Link>
                <a href="#contact" className="btn btn-outline">Contact Sales</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Testimonials</span>
            <h2>Trusted by Leading Organizations</h2>
            <p>Hear from institutions and individuals who trust our platform</p>
          </div>
          
          <div className="testimonial-container">
            <button 
              className="nav-arrow left" 
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </button>
            
            <div className="testimonial-slider">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="testimonial-slide"
                >
                  <div className="testimonial-content">
                    <FaQuoteLeft className="quote-icon" />
                    <p>{testimonials[currentTestimonial].content}</p>
                    <div className="testimonial-rating">
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`star ${i < testimonials[currentTestimonial].rating ? 'active' : ''}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <div className="testimonial-author">
                      <div className="testimonial-avatar">
                        {testimonials[currentTestimonial].avatar}
                      </div>
                      <div className="author-info">
                        <h4>{testimonials[currentTestimonial].name}</h4>
                        <p>{testimonials[currentTestimonial].role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <button 
              className="nav-arrow right" 
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </button>
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>
          
          <div className="testimonial-logos">
            <div className="logo-item"><FaMicrosoft /></div>
            <div className="logo-item"><FaGoogle /></div>
            <div className="logo-item"><FaAws /></div>
            <div className="logo-item"><FaLaptopCode /></div>
            <div className="logo-item"><FaMicrochip /></div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Transform Your Verification Process?</h2>
            <p>Join over 5,000+ institutions and employers who trust our platform for secure, instant certificate verification.</p>
            
            <div className="cta-features">
              <div className="cta-feature">
                <BsCheckCircleFill className="feature-icon" />
                <span>No credit card required</span>
              </div>
              <div className="cta-feature">
                <BsCheckCircleFill className="feature-icon" />
                <span>Get started in minutes</span>
              </div>
              <div className="cta-feature">
                <BsCheckCircleFill className="feature-icon" />
                <span>24/7 customer support</span>
              </div>
            </div>
            
            <div className="cta-buttons">
              <Link to="/verify" className="btn btn-primary btn-large">
                Get Started for Free
              </Link>
              <a href="#contact" className="btn btn-outline btn-large">
                Schedule a Demo
              </a>
            </div>
            
            <div className="cta-trust">
              <div className="trusted-by">
                <div className="trusted-avatars">
                  <div className="avatar">👩‍💼</div>
                  <div className="avatar">👨‍💻</div>
                  <div className="avatar">👩‍🎓</div>
                  <div className="avatar">👨‍🏫</div>
                  <div className="avatar">+4.5K</div>
                </div>
                <p>Trusted by professionals worldwide</p>
              </div>
              
              <div className="rating">
                <div className="stars">★★★★★</div>
                <p>4.9/5 from 1,200+ reviews</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="cta-image"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="/images/cta-dashboard.png" 
              alt="Dashboard Preview" 
              className="dashboard-image"
            />
            
            <div className="floating-badge badge-1">
              <div className="badge-icon">🚀</div>
              <div>
                <div className="badge-value">85%</div>
                <div className="badge-label">Faster Verification</div>
              </div>
            </div>
            
            <div className="floating-badge badge-2">
              <div className="badge-icon">🔒</div>
              <div>
                <div className="badge-value">100%</div>
                <div className="badge-label">Secure</div>
              </div>
            </div>
          </motion.div>
        
        <div className="cta-wave">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="#ffffff" fillOpacity="1" d="M0,160L48,154.7C96,149,192,139,288,154.7C384,171,480,213,576,229.3C672,245,768,235,864,202.7C960,171,1056,117,1152,112C1248,107,1344,149,1392,170.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="container">
            <div className="footer-content">
              <div className="footer-about">
                <div className="footer-logo">
                  <FaBitcoin className="logo-icon" />
                  <span>AcademiaVerify</span>
                </div>
                <p className="footer-description">
                  Revolutionizing certificate verification with blockchain technology for a more secure and transparent future.
                </p>
                <div className="social-links">
                  <a href="#" className="social-link" aria-label="Facebook">
                    <FaFacebookF />
                  </a>
                  <a href="#" className="social-link" aria-label="Twitter">
                    <FaTwitter />
                  </a>
                  <a href="#" className="social-link" aria-label="LinkedIn">
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>
              
              <div className="footer-links">
                <div className="footer-column">
                  <h4>Product</h4>
                  <ul>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#demo">Demo</a></li>
                    <li><a href="#integrations">Integrations</a></li>
                    <li><a href="#roadmap">Roadmap</a></li>
                  </ul>
                </div>
                
                <div className="footer-column">
                  <h4>Solutions</h4>
                  <ul>
                    <li><a href="#education">Education</a></li>
                    <li><a href="#enterprise">Enterprise</a></li>
                    <li><a href="#government">Government</a></li>
                    <li><a href="#nonprofit">Non-Profit</a></li>
                    <li><a href="#startups">Startups</a></li>
                  </ul>
                </div>
                
                <div className="footer-column">
                  <h4>Resources</h4>
                  <ul>
                    <li><a href="#blog">Blog</a></li>
                    <li><a href="#guides">Guides</a></li>
                    <li><a href="#webinars">Webinars</a></li>
                    <li><a href="#api-docs">API Docs</a></li>
                    <li><a href="#help-center">Help Center</a></li>
                  </ul>
                </div>
                
                <div className="footer-column">
                  <h4>Company</h4>
                  <ul>
                    <li><a href="#about">About Us</a></li>
                    <li><a href="#careers">Careers</a></li>
                    <li><a href="#press">Press</a></li>
                    <li><a href="#partners">Partners</a></li>
                    <li><a href="#contact">Contact</a></li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="footer-newsletter">
              <h4>Subscribe to our newsletter</h4>
              <p>Get the latest updates, news and product offers.</p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required 
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-copyright">
              &copy; {new Date().getFullYear()} AcademiaVerify. All rights reserved.
            </div>
            
            <div className="footer-legal">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
        
        <div className="footer-contact-bar">
          <div className="container">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <div className="contact-label">Email Us</div>
                <a href="mailto:info@academiaverify.com" className="contact-value">info@academiaverify.com</a>
              </div>
            </div>
            
            <div className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <div>
                <div className="contact-label">Call Us</div>
                <a href="tel:+18005551234" className="contact-value">+1 (800) 555-1234</a>
              </div>
            </div>
            
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <div className="contact-label">India Office</div>
                <div className="contact-value">Blockchain Tower, 7th Floor, HSR Layout, Bengaluru, Karnataka 560102</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
