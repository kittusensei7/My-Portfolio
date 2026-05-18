    const { useState, useEffect, useRef } = React;

    const DATA = {
      name: "Jagadeesh Easarapu",
      roles: ["Full Stack Developer", "AI/ML Engineer"],
      email: "easarapujagadeesh17@gmail.com",
      phone: "+91 82477 59279",
      linkedin: "https://linkedin.com/in/jagadeesheasarapu",
      github: "https://github.com/kittusensei7",
      location: "Visakhapatnam, India",
      bio: "B.Tech graduate in Computer Science (AI & ML, 2026) with practical exposure to full-stack development â€” React on the frontend and Node.js, Express.js, MongoDB, and REST APIs on the backend. Worked on real projects involving database design, API integration, ML model integration, and UI development. Not an expert yet, but someone who learns fast, communicates clearly, solves problems methodically, and takes ownership of work. Ready to join a team, contribute from day one, and grow from there.",
      education: [
        { title: "B.Tech â€” Computer Science Engineering (AI & ML)", institution: "Avanthi's Research & Technological Academy, Vizianagaram", date: "2022 â€“ 2026", grade: "CGPA: 7.87 / 10" },
        { title: "Intermediate â€” MPC", institution: "Narayana Junior College", date: "2020 â€“ 2022", grade: "Percentage: 69%" }
      ],
      skills: [
        { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Responsive Web Design"] },
        { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Python"] },
        { category: "Database", items: ["MySQL", "MongoDB", "SQL (Joins, Subqueries, CRUD, Query Optimization)"] },
        { category: "AI/ML", items: ["Machine Learning", "Collaborative Filtering", "NLP", "Speech Recognition"] },
        { category: "Tools", items: ["Git", "GitHub", "Docker (basics)"] },
        { category: "Soft Skills", items: ["Problem Solving", "Communication", "Fast Learner"] }
      ],
      projects: [
        { title: "Food Delivery Platform", tech: "React.js, Node.js, Express.js, MongoDB, REST API", year: "2025", github: "https://github.com/kittusensei7/Food-Delivery-App.git", tags: ["React", "Node.js", "MongoDB", "REST API"], description: "Improved DB query performance by 40% using MongoDB compound indexing, query caching, and aggregation pipelines for real-time order analytics." },
        { title: "E-Learning Recommendation System", tech: "Python, Machine Learning, Collaborative Filtering", year: "2026", github: "https://github.com/kittusensei7/Personalized-E--Learning-Course-Recommendation-System.git", tags: ["Python", "ML", "NLP"], description: "Engineered hybrid recommendation engine combining content-based and collaborative filtering for personalized course suggestions." },
        { title: "Heart Stroke Prediction", tech: "Python, Machine Learning, Data Analysis", year: "2025", github: "https://github.com/kittusensei7/Heart-Stroke-Prediction-.git", tags: ["Python", "ML", "Data Analysis"], description: "Built ML model to predict heart stroke risk based on patient health parameters." },
        { title: "Team Task Manager", tech: "Full Stack, React, Node.js", year: "2025", github: "https://github.com/kittusensei7/team-task-manager.git", tags: ["React", "Node.js", "Full Stack"], description: "Built collaborative task management system for teams with task assignment and status tracking." },
        { title: "Sylvie AI Desktop Assistant", tech: "Python, Speech Recognition, NLP, Automation", year: "2025", github: "https://github.com/kittusensei7", tags: ["Python", "NLP", "Speech"], description: "Developed voice-controlled AI desktop assistant automating system tasks." }
      ],
      experience: [
        { date: "2024", role: "AI Agent Presenter & Demo Lead", company: "Tech Fest Expo | Avanthi's RTA", description: "Presented live Web UI AI Agent demo at college Tech Fest Expo." },
        { date: "2025 â€“ Ongoing", role: "Independent Full-Stack Developer", company: "Self-Directed Projects", description: "Designed, built, and deployed multiple production-grade full-stack apps." },
        { date: "2022 â€“ 2026", role: "B.Tech Student â€” CSE (AI & ML)", company: "Avanthi's RTA", description: "Active participant in technical events, hackathons, and project expos." }
      ],
      certifications: [
        { name: "Full Stack Web Development", issuer: "freeCodeCamp.org", date: "Junâ€“Sep 2024" },
        { name: "DevOps & Docker Fundamentals", issuer: "DataPro Software Institute", date: "Aug 2024" },
        { name: "Generative AI Certification", issuer: "GeeksforGeeks", date: "2024" },
        { name: "Data Analyst Certification", issuer: "OneRoadMap", date: "2024" }
      ],
      hackathons: [
        { name: "ITyukta Hackathon", event: "JNTUGV | 2024", description: "Collaborated with cross-functional team to ideate, design, and prototype working software solution." },
        { name: "Tech Fest Expo â€” AI Agent Showcase", event: "Avanthi's RTA | 2024", description: "Presented live Web UI AI Agent demo. Received recognition for innovation." }
      ],
      testimonials: [
        { quote: "Jagadeesh has a rare combination of technical depth and communication clarity. He built our food delivery backend with clean architecture and delivered on time.", author: "Academic Project Guide, Avanthi's RTA" },
        { quote: "His AI agent demo at the Tech Fest was genuinely impressive â€” a working product, not just a prototype.", author: "Tech Fest Judge, Industry Expert, 2024" },
        { quote: "Working with Jagadeesh in the ITyukta hackathon showed us his ability to stay calm under pressure and ship working code.", author: "Hackathon Teammate, ITyukta 2024" }
      ],
      blog: [
        { title: "How I Improved MongoDB Query Performance by 40%", category: "Backend", readTime: "5 min read" },
        { title: "Building a Hybrid Recommendation Engine with Python", category: "AI/ML", readTime: "7 min read" },
        { title: "From Student to Developer: What Actually Works", category: "Career", readTime: "4 min read" }
      ]
    };

    function Preloader() {
      const [count, setCount] = useState(100);
      useEffect(() => {
        const interval = setInterval(() => {
          setCount(prev => prev <= 0 ? (clearInterval(interval), 0) : prev - 1);
        }, 18);
        return () => clearInterval(interval);
      }, []);
      return (
        <div className="preloader">
          <div className="preloader-loader"></div>
          <div className="preloader-count">{count}%</div>
        </div>
      );
    }

    function CustomCursor() {
      const dotRef = useRef(null);
      const ringRef = useRef(null);
      useEffect(() => {
        let dotX = 0, dotY = 0, ringX = 0, ringY = 0, targetX = 0, targetY = 0, isHovering = false;
        const handleMouseMove = (e) => { targetX = e.clientX; targetY = e.clientY; };
        const animate = () => {
          const speed = isHovering ? 0.03 : 0.08;
          dotX += (targetX - dotX) * 0.2;
          dotY += (targetY - dotY) * 0.2;
          ringX += (targetX - ringX) * speed;
          ringY += (targetY - ringY) * speed;
          if (dotRef.current) dotRef.current.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
          if (ringRef.current) ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
          requestAnimationFrame(animate);
        };
        const handleHoverStart = () => { isHovering = true; dotRef.current?.classList.add('expanded'); ringRef.current?.classList.add('expanded'); };
        const handleHoverEnd = () => { isHovering = false; dotRef.current?.classList.remove('expanded'); ringRef.current?.classList.remove('expanded'); };
        document.addEventListener('mousemove', handleMouseMove);
        animate();
        setTimeout(() => {
          document.querySelectorAll('a, button, .project-row, .blog-card, .skill-card, .about-card, .contact-link-row, .submit-btn').forEach(el => {
            el.addEventListener('mouseenter', handleHoverStart);
            el.addEventListener('mouseleave', handleHoverEnd);
          });
        }, 2000);
        return () => document.removeEventListener('mousemove', handleMouseMove);
      }, []);
      return (<><div ref={dotRef} className="cursor-dot"></div><div ref={ringRef} className="cursor-ring"></div></>);
    }

    function Particles() {
      const particles = Array(20).fill(null).map((_, i) => ({ id: i, left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 10, size: Math.random() * 4 + 2 }));
      return (
        <div className="particles">
          {particles.map(p => <div key={p.id} className="particle" style={{ left: `${p.left}%`, top: `${p.top}%`, width: `${p.size}px`, height: `${p.size}px`, animationDelay: `${p.delay}s`, animationDuration: `${15 + Math.random() * 10}s` }} />)}
        </div>
      );
    }

    function TechIconLogo() {
      return (
        <svg className="nav-logo-icon" viewBox="0 0 40 40">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#7b2ff7" />
            </linearGradient>
          </defs>
          <path d="M10 8 L10 32" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round" fill="none" style={{ animation: 'bracketPulse 2s ease-in-out infinite' }} />
          <path d="M30 8 L30 32" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round" fill="none" style={{ animation: 'bracketPulse 2s ease-in-out infinite', animationDelay: '0.3s' }} />
          <path d="M15 25 L25 25" stroke="url(#logoGradient)" strokeWidth="3" strokeLinecap="round" fill="none" style={{ animation: 'codeMove 2s ease-in-out infinite' }} />
        </svg>
      );
    }

    function AnimatedTechAvatar() {
      return (
        <div className="hero-avatar-container">
          <div className="hero-avatar-ring"></div>
          <div className="hero-avatar-ring-inner"></div>
          <svg className="hero-avatar-svg" viewBox="0 0 350 350">
            <defs>
              <linearGradient id="techBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a1a2e" />
                <stop offset="100%" stopColor="#16213e" />
              </linearGradient>
              <linearGradient id="techAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="#7b2ff7" />
              </linearGradient>
              <linearGradient id="botBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2d3a4a" />
                <stop offset="100%" stopColor="#1a2332" />
              </linearGradient>
              <filter id="techGlow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="screenGlow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Background circle */}
            <circle cx="175" cy="175" r="165" fill="url(#techBg)" stroke="url(#techAccent)" strokeWidth="2" />
            <circle cx="175" cy="175" r="155" fill="none" stroke="rgba(0, 212, 255, 0.1)" strokeWidth="1" strokeDasharray="3 6" />

            {/* Laptop base */}
            <path d="M80 220 L130 200 L220 200 L270 220 L280 230 L70 230 Z" fill="#1a2332" stroke="url(#techAccent)" strokeWidth="1.5" />

            {/* Laptop screen */}
            <rect x="90" y="140" width="170" height="65" rx="5" fill="#0a0a12" stroke="url(#techAccent)" strokeWidth="2" />

            {/* Screen glow/content */}
            <rect x="95" y="145" width="160" height="55" rx="3" fill="#0d1520" />

            {/* Code lines on screen */}
            <line x1="100" y1="155" x2="140" y2="155" stroke="#00d4ff" strokeWidth="2" style={{ animation: 'codeMove 2s ease-in-out infinite' }} opacity="0.9" />
            <line x1="105" y1="165" x2="180" y2="165" stroke="#7b2ff7" strokeWidth="2" style={{ animation: 'codeMove 2.5s ease-in-out infinite', animationDelay: '0.2s' }} opacity="0.8" />
            <line x1="100" y1="175" x2="120" y2="175" stroke="#00d4ff" strokeWidth="2" style={{ animation: 'codeMove 1.8s ease-in-out infinite', animationDelay: '0.4s' }} opacity="0.9" />
            <line x1="110" y1="185" x2="160" y2="185" stroke="#00d4ff" strokeWidth="2" style={{ animation: 'codeMove 2.2s ease-in-out infinite', animationDelay: '0.6s' }} opacity="0.7" />
            <line x1="115" y1="195" x2="200" y2="195" stroke="#7b2ff7" strokeWidth="2" style={{ animation: 'codeMove 2s ease-in-out infinite', animationDelay: '0.8s' }} opacity="0.8" />

            {/* Bot head */}
            <rect x="140" y="85" width="70" height="60" rx="15" fill="url(#botBody)" stroke="url(#techAccent)" strokeWidth="2" />

            {/* Bot antenna */}
            <line x1="175" y1="85" x2="175" y2="70" stroke="url(#techAccent)" strokeWidth="2" />
            <circle cx="175" cy="65" r="5" fill="#00d4ff" filter="url(#techGlow)" style={{ animation: 'pulse 1.5s ease-in-out infinite' }} />

            {/* Bot eyes */}
            <circle cx="158" cy="110" r="8" fill="#0a0a12" stroke="#00d4ff" strokeWidth="1.5" />
            <circle cx="158" cy="110" r="4" fill="#00d4ff" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <circle cx="192" cy="110" r="8" fill="#0a0a12" stroke="#00d4ff" strokeWidth="1.5" />
            <circle cx="192" cy="110" r="4" fill="#00d4ff" style={{ animation: 'pulse 2s ease-in-out infinite', animationDelay: '0.5s' }} />

            {/* Bot smile */}
            <path d="M160 125 Q175 135 190 125" stroke="#00d4ff" strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Bot ears/speakers */}
            <rect x="135" y="100" width="8" height="20" rx="3" fill="#1a2332" stroke="url(#techAccent)" strokeWidth="1" />
            <rect x="207" y="100" width="8" height="20" rx="3" fill="#1a2332" stroke="url(#techAccent)" strokeWidth="1" />

            {/* Bot body/chest panel */}
            <rect x="155" y="235" width="40" height="35" rx="8" fill="url(#botBody)" stroke="url(#techAccent)" strokeWidth="1.5" />

            {/* Chest display */}
            <rect x="162" y="242" width="26" height="15" rx="3" fill="#0a0a12" />
            <text x="175" y="253" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#00d4ff">&lt;/&gt;</text>

            {/* Floating particles around */}
            <circle cx="70" cy="100" r="5" fill="#00d4ff" filter="url(#techGlow)" style={{ animation: 'bounce 2s ease-in-out infinite' }} />
            <circle cx="280" cy="120" r="4" fill="#7b2ff7" filter="url(#techGlow)" style={{ animation: 'bounce 2.5s ease-in-out infinite', animationDelay: '0.3s' }} />
            <circle cx="60" cy="220" r="6" fill="#00d4ff" filter="url(#techGlow)" style={{ animation: 'bounce 3s ease-in-out infinite', animationDelay: '0.6s' }} />
            <circle cx="290" cy="200" r="5" fill="#7b2ff7" filter="url(#techGlow)" style={{ animation: 'bounce 2.2s ease-in-out infinite', animationDelay: '0.9s' }} />
            <circle cx="85" cy="280" r="4" fill="#00d4ff" filter="url(#techGlow)" style={{ animation: 'bounce 2.8s ease-in-out infinite', animationDelay: '1.2s' }} />
            <circle cx="265" cy="290" r="5" fill="#7b2ff7" filter="url(#techGlow)" style={{ animation: 'bounce 2s ease-in-out infinite', animationDelay: '1.5s' }} />

            {/* Binary/code floating */}
            <text x="50" y="150" fontFamily="monospace" fontSize="8" fill="#00d4ff" opacity="0.5" style={{ animation: 'codeMove 4s ease-in-out infinite' }}>01001</text>
            <text x="280" y="170" fontFamily="monospace" fontSize="8" fill="#7b2ff7" opacity="0.5" style={{ animation: 'codeMove 3.5s ease-in-out infinite', animationDelay: '1s' }}>11010</text>
          </svg>
        </div>
      );
    }

    function Nav() {
      return (
        <nav className="nav">
          <a href="#" className="nav-logo">
            <TechIconLogo />
            <span className="nav-logo-text">JE</span>
          </a>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
            <span className="nav-status">Open to Work</span>
          </div>
        </nav>
      );
    }

    function Hero() {
      const [roleIndex, setRoleIndex] = useState(0);
      const [displayText, setDisplayText] = useState('');
      const [isDeleting, setIsDeleting] = useState(false);
      useEffect(() => {
        const currentRole = DATA.roles[roleIndex];
        let timeout;
        if (!isDeleting && displayText.length < currentRole.length) {
          timeout = setTimeout(() => setDisplayText(currentRole.slice(0, displayText.length + 1)), 100);
        } else if (!isDeleting && displayText.length === currentRole.length) {
          timeout = setTimeout(() => setIsDeleting(true), 2500);
        } else if (isDeleting && displayText.length > 0) {
          timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 50);
        } else if (isDeleting && displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % DATA.roles.length);
        }
        return () => clearTimeout(timeout);
      }, [displayText, isDeleting, roleIndex]);
      const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      return (
        <section className="hero">
          <div className="hero-content">
            <div className="hero-name">
              <span className="hero-name-line">JAGADEESH</span>
              <span className="hero-name-line">EASARAPU</span>
            </div>
            <div className="hero-meta">
              <span className="hero-meta-item"><span>Full Stack Developer</span> | AI/ML Engineer</span>
              <span className="hero-meta-item"><span>{DATA.location}</span></span>
            </div>
            <p className="hero-role">
              <span className="hero-role-text">{displayText}</span>
              <span className="cursor">|</span>
            </p>
          </div>
          <div className="hero-avatar">
            <AnimatedTechAvatar />
          </div>
          <div className="scroll-btn" onClick={scrollToAbout}>
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="55" className="scroll-btn-circle" />
              <circle cx="60" cy="60" r="45" className="scroll-btn-path" strokeDasharray="5 3" />
              <path d="M60 60 L60 85" className="scroll-btn-arrow" />
              <polygon points="55,80 60,85 65,80" className="scroll-btn-arrow" />
              <path id="scrollTextPath" d="M 60 15 A 45 45 0 0 1 105 60" fill="none" />
              <text className="scroll-btn-text"><textPath href="#scrollTextPath" startOffset="0">SCROLL DOWN â€¢ SCROLL DOWN â€¢</textPath></text>
            </svg>
          </div>
        </section>
      );
    }

    function Marquee({ text }) {
      const content = text + ' â€¢ ' + text + ' â€¢ ' + text + ' â€¢ ' + text + ' â€¢ ' + text + ' â€¢ ' + text;
      return (
        <div className="marquee-container">
          <div className="marquee">
            <div className="marquee-content"><span className="marquee-text">{content}</span></div>
            <div className="marquee-content" aria-hidden="true"><span className="marquee-text">{content}</span></div>
          </div>
        </div>
      );
    }

    function useReveal() {
      const ref = useRef(null);
      useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
        }, { threshold: 0.1 });
        ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
      }, []);
      return ref;
    }

    function AboutSection() {
      const sectionRef = useReveal();
      return (
        <section id="about" className="section" ref={sectionRef}>
          <div className="marquee-bg">ABOUT</div>
          <div className="section-inner">
            <h2 className="section-title reveal">About Me</h2>
            <div className="about-grid">
              <div className="about-text reveal"><p>{DATA.bio}</p></div>
              <div className="about-cards reveal">
                <div className="about-card"><div className="about-card-label">Email</div><div className="about-card-value"><a href={`mailto:${DATA.email}`} className="about-card-link">{DATA.email}</a></div></div>
                <div className="about-card"><div className="about-card-label">Phone</div><div className="about-card-value"><a href={`tel:${DATA.phone}`} className="about-card-link">{DATA.phone}</a></div></div>
                <div className="about-card"><div className="about-card-label">Location</div><div className="about-card-value">{DATA.location}</div></div>
                <div className="about-card"><div className="about-card-label">Status</div><div className="about-card-value">Open to Work</div></div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    function SkillsSection() {
      const sectionRef = useReveal();
      return (
        <section id="skills" className="section" ref={sectionRef}>
          <div className="marquee-bg">SKILLS</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Skills</h2>
            <div className="skills-grid">
              {DATA.skills.map((skill, index) => (
                <div key={index} className="skill-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <div className="skill-card-title">{skill.category}</div>
                  <div className="skill-tags">{skill.items.map((item, i) => (<span key={i} className="skill-tag">{item}</span>))}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function ProjectsSection() {
      const sectionRef = useReveal();
      return (
        <section id="projects" className="section" ref={sectionRef}>
          <div className="marquee-bg">PROJECTS</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Projects</h2>
            <div className="projects-list">
              {DATA.projects.map((project, index) => (
                <div key={index} className="project-row reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="project-info">
                    <span className="project-title">{project.title}</span>
                    <span className="project-meta">{project.tech} â€¢ {project.year}</span>
                  </div>
                  <div className="project-tags">{project.tags.map((tag, i) => (<span key={i} className="project-tag">{tag}</span>))}</div>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    <span>View</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function ExperienceSection() {
      const sectionRef = useReveal();
      return (
        <section id="experience" className="section" ref={sectionRef}>
          <div className="marquee-bg">EXPERIENCE</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Experience</h2>
            <div className="experience-list">
              {DATA.experience.map((exp, index) => (
                <div key={index} className="experience-item reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <div className="experience-date">{exp.date}</div>
                  <div className="experience-content">
                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                    <p>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function EducationSection() {
      const sectionRef = useReveal();
      return (
        <section id="education" className="section" ref={sectionRef}>
          <div className="marquee-bg">EDUCATION</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Education</h2>
            <div className="education-grid">
              {DATA.education.map((edu, index) => (
                <div key={index} className="education-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <h3>{edu.title}</h3>
                  <h4>{edu.institution}</h4>
                  <div className="date">{edu.date}</div>
                  <div className="grade">{edu.grade}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function CertificationsSection() {
      const sectionRef = useReveal();
      return (
        <section id="certifications" className="section" ref={sectionRef}>
          <div className="marquee-bg">CERTIFICATIONS</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Certifications</h2>
            <div className="certifications-list">
              {DATA.certifications.map((cert, index) => (
                <div key={index} className="certification-item reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <div className="certification-info"><h3>{cert.name}</h3><p>{cert.issuer}</p></div>
                  <div className="certification-date">{cert.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function HackathonsSection() {
      const sectionRef = useReveal();
      return (
        <section id="hackathons" className="section" ref={sectionRef}>
          <div className="marquee-bg">HACKATHONS</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Hackathons</h2>
            <div className="hackathons-grid">
              {DATA.hackathons.map((hack, index) => (
                <div key={index} className="hackathon-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <h3>{hack.name}</h3>
                  <h4>{hack.event}</h4>
                  <p>{hack.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function TestimonialsSection() {
      const sectionRef = useReveal();
      return (
        <section id="testimonials" className="section" ref={sectionRef}>
          <div className="marquee-bg">TESTIMONIALS</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Testimonials</h2>
            <div className="testimonials-grid">
              {DATA.testimonials.map((test, index) => (
                <div key={index} className="testimonial-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <p className="testimonial-quote">{test.quote}</p>
                  <span className="testimonial-author">â€” {test.author}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function BlogSection() {
      const sectionRef = useReveal();
      return (
        <section id="blog" className="section" ref={sectionRef}>
          <div className="marquee-bg">BLOG</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Blog</h2>
            <div className="blog-grid">
              {DATA.blog.map((post, index) => (
                <div key={index} className="blog-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                  <div className="blog-card-header">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-status">Coming Soon</span>
                  </div>
                  <h3>{post.title}</h3>
                  <span className="blog-read-time">{post.readTime} read</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    function ContactSection() {
      const sectionRef = useReveal();
      return (
        <section id="contact" className="section" ref={sectionRef}>
          <div className="marquee-bg">CONTACT</div>
          <div className="section-inner">
            <h2 className="section-title reveal">Get in Touch</h2>
            <div className="contact-grid">
              <div className="contact-links reveal">
                <a href={`mailto:${DATA.email}`} className="contact-link-row"><div className="contact-link-left"><span className="contact-link-icon">Email</span><span className="contact-link-value">{DATA.email}</span></div><span className="contact-arrow">â†’</span></a>
                <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link-row"><div className="contact-link-left"><span className="contact-link-icon">LinkedIn</span><span className="contact-link-value">linkedin.com/in/jagadeesheasarapu</span></div><span className="contact-arrow">â†’</span></a>
                <a href={DATA.github} target="_blank" rel="noopener noreferrer" className="contact-link-row"><div className="contact-link-left"><span className="contact-link-icon">GitHub</span><span className="contact-link-value">github.com/kittusensei7</span></div><span className="contact-arrow">â†’</span></a>
                <a href={`tel:${DATA.phone}`} className="contact-link-row"><div className="contact-link-left"><span className="contact-link-icon">Phone</span><span className="contact-link-value">{DATA.phone}</span></div><span className="contact-arrow">â†’</span></a>
                <div className="contact-link-row"><div className="contact-link-left"><span className="contact-link-icon">Location</span><span className="contact-link-value">{DATA.location}</span></div></div>
              </div>
              <form className="contact-form reveal" style={{ transitionDelay: '0.1s' }} onSubmit={(e) => e.preventDefault()}>
                <div className="form-group"><label>Name</label><input type="text" placeholder="Your name" /></div>
                <div className="form-group"><label>Email</label><input type="email" placeholder="Your email" /></div>
                <div className="form-group"><label>Message</label><textarea placeholder="Your message"></textarea></div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      );
    }

    function Footer() {
      return (
        <footer className="footer">
          <div className="footer-left">Â© 2026 Jagadeesh Easarapu. All rights reserved.</div>
          <div className="footer-links">
            <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="LinkedIn"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg></a>
            <a href={DATA.github} target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="GitHub"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg></a>
          </div>
          <div className="footer-built">Built with React</div>
        </footer>
      );
    }

    function App() {
      const [loaded, setLoaded] = useState(false);
      useEffect(() => { const timer = setTimeout(() => setLoaded(true), 3000); return () => clearTimeout(timer); }, []);
      return (
        <>
          {!loaded && <Preloader />}
          <Particles />
          <CustomCursor />
          <Nav />
          <Hero />
          <AboutSection />
          <Marquee text="SKILLS" />
          <SkillsSection />
          <Marquee text="PROJECTS" />
          <ProjectsSection />
          <Marquee text="EXPERIENCE" />
          <ExperienceSection />
          <Marquee text="EDUCATION" />
          <EducationSection />
          <Marquee text="CERTIFICATIONS" />
          <CertificationsSection />
          <Marquee text="HACKATHONS" />
          <HackathonsSection />
          <Marquee text="TESTIMONIALS" />
          <TestimonialsSection />
          <Marquee text="BLOG" />
          <BlogSection />
          <Marquee text="CONTACT" />
          <ContactSection />
          <Footer />
        </>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);
  </script>
