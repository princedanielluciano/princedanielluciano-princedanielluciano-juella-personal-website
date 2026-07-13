import { useEffect, useState, useRef } from 'react'
import heroImgDark from './assets/ellaa.png'
import heroImgLight from './assets/ellaa with sunglass.png'
import achievementsImg from './assets/achievements.png'
import friendsImg from './assets/friends.png'
import place1Img from './assets/place1.png'
import asawaImg from './assets/asawa ko.png'
import bffImg from './assets/bff.jpg'
import familyImg from './assets/family.jpg'
import famImg from './assets/fam.jpg'
import educationImg from './assets/education.jpg'
import dreamImg from './assets/dream.png'
import dream1Img from './assets/dream1.png'
import bfImg from './assets/bf.png'
import { 
  FaFacebook, 
  FaInstagram, 
  FaTwitter, 
  FaEnvelope 
} from "react-icons/fa";
import './App.css'

const aboutTabs = [
  { id: 'favorites', label: 'Favorite Places' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Achievement / Certificates' },
  { id: 'friends', label: 'Friends' },
  { id: 'family', label: 'Family' },
  { id: 'mybf', label: 'My BF' },
  { id: 'dreams', label: 'My Dreams' },
]
const aboutGallery = {
  favorites: [
    { img: place1Img, title: "Pampangga" },
    { img:  asawaImg, title: "Special Moments" },
  ],
  family: [
    { img: familyImg, title: "Family Time" },
    { img:  famImg, title: "" },
  ],
  habits: [
    { img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773", title: "Study Routine" },
    { img: "https://images.unsplash.com/photo-1556911220-bff31c812dba", title: "Daily Habits" },
  ],



certificates: [
  { 
    img: achievementsImg,
    title: "Achievement Award"
  },
],



  dreams: [
    { img:  dreamImg, title: "Dream Career" },
    { img:  dream1Img, title: "Future Goal" },
  ],
  bonding: [
  { img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70", title: "Best Friends Bonding" },
  { img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1", title: "Group Hangout" },
  { img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1", title: "Fun Moments Together" },
  { img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", title: "Outdoor Bonding" },
],
friends: [
  {
    img: friendsImg, 
    title: "Friends Memories"
  },
  {
    img: bffImg,
    title: "Meet my Best Friends"
  },
],

mybf: [
  {
    img:bfImg,
    title: "Special Moments"
  },
],

education: [
  {
    img: educationImg,
    title: "Education Journey"
  },
],
}
const navItems = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'about', label: 'About', icon: '👤' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'business', label: 'My Business', icon: '💼' },
  { id: 'contact', label: 'Contact', icon: '📬' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
]



const aboutSections = [
  {
    id: "education",
    title: "Education",
    description:
      "My academic journey, experiences, and lessons that helped me grow.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
  },

  {
  id: "achievement",
  title: "Achievement / Certificates",
  description:
    "Awards and certificates from my journey.",
  image:"C:\Users\Administrator\Desktop\Reactjs\src\assets\achievements.png",
},


  {
    id: "friends",
    title: "Friends",
    description:
      "Memories and moments with friends.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
  },

  {
    id: "family",
    title: "Family",
    description:
      "The people who support and inspire me.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300",
  },

  {
    id: "mybf",
    title: "My BF",
    description:
      "Special memories.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
  },

  {
    id: "dreams",
    title: "My Dreams",
    description:
      "My goals and future plans.",
    image:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
const [manualTheme, setManualTheme] = useState(
  () => localStorage.getItem('portfolio-theme') || 'dark'
)
  const [hovered, setHovered] = useState(false)
  const [settingsView, setSettingsView] = useState('profile')
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('portfolio-auth') === 'true',
  )
  const [contactStatus, setContactStatus] = useState('')
  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' })
  const [loginStatus, setLoginStatus] = useState('')
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordStatus, setPasswordStatus] = useState('')
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
const [aboutTab, setAboutTab] = useState('favorites')
  const effectiveTheme = hovered ? 'dark' : manualTheme

  useEffect(() => {
    document.body.classList.toggle('dark-mode', effectiveTheme === 'dark')
    localStorage.setItem('portfolio-theme', manualTheme)
  }, [effectiveTheme, manualTheme])

  const handleSectionChange = (section) => {
    setActiveSection(section)
    if (section !== 'settings') {
      setSettingsOpen(false)
      setAccountOpen(false)
    }
  }
 const revealRefs = useRef([]);

const addRevealRef = (el) => {
  if (el && !revealRefs.current.includes(el)) {
    revealRefs.current.push(el);
  }
};

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealRefs.current.forEach((item) => {
    observer.observe(item);
  });

  return () => observer.disconnect();

}, [aboutTab]);     



  const handleContactSubmit = (event) => {
    event.preventDefault()
    const { name, email, message } = contactForm

    if (!name || !email || !message) {
      setContactStatus('Please fill in your name, email, and a message.')
      return
    }

    if (!email.includes('@')) {
      setContactStatus('Please enter a valid email address.')
      return
    }

    if (message.length < 10) {
      setContactStatus('Please share a little more detail so your message feels personal.')
      return
    }

    setContactStatus('Opening your email app...')
    window.location.href = `mailto:juella.mabalay@example.com?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`
    setContactForm({ name: '', email: '', message: '' })
  }

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    const { identifier, password } = loginForm

    if (!identifier || !password) {
      setLoginStatus('Please enter both your username or email and your password.')
      return
    }

    if (password.length < 6) {
      setLoginStatus('Password must include at least 6 characters.')
      return
    }

    localStorage.setItem('portfolio-auth', 'true')
    setIsAuthenticated(true)
    setLoginStatus('Signed in successfully.')
    setSettingsView('password')
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()
    const { currentPassword, newPassword, confirmPassword } = passwordForm

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordStatus('Please complete all password fields.')
      return
    }

    if (newPassword.length < 6) {
      setPasswordStatus('Password must be at least 6 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus('New password and confirmation do not match.')
      return
    }

    setPasswordStatus('Password updated successfully.')
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  const renderSettingsView = () => {
    if (settingsView === 'password') {
      if (!isAuthenticated) {
        return (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label className="field">
              <span>Username or Email</span>
              <input
                value={loginForm.identifier}
                onChange={(event) =>
                  setLoginForm((previous) => ({ ...previous, identifier: event.target.value }))
                }
                type="text"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                value={loginForm.password}
                onChange={(event) =>
                  setLoginForm((previous) => ({ ...previous, password: event.target.value }))
                }
                type="password"
                placeholder="Enter your password"
                required
              />
            </label>
            <button className="button primary" type="submit">
              Login
            </button>
            <p className="form-status" aria-live="polite">
              {loginStatus}
            </p>
          </form>
        )
      }

      return (
        <form className="auth-form" onSubmit={handlePasswordSubmit}>
          <label className="field">
            <span>Current Password</span>
            <input
              value={passwordForm.currentPassword}
              onChange={(event) =>
                setPasswordForm((previous) => ({ ...previous, currentPassword: event.target.value }))
              }
              type="password"
              required
            />
          </label>
          <label className="field">
            <span>New Password</span>
            <input
              value={passwordForm.newPassword}
              onChange={(event) =>
                setPasswordForm((previous) => ({ ...previous, newPassword: event.target.value }))
              }
              type="password"
              required
            />
          </label>
          <label className="field">
            <span>Confirm Password</span>
            <input
              value={passwordForm.confirmPassword}
              onChange={(event) =>
                setPasswordForm((previous) => ({ ...previous, confirmPassword: event.target.value }))
              }
              type="password"
              required
            />
          </label>
          <div className="form-actions">
            <button className="button primary" type="submit">
              Save Password
            </button>
          </div>
          <p className="form-status" aria-live="polite">
            {passwordStatus}
          </p>
        </form>
      )
    }

    return (
      <div className="profile-summary">
        <div>
          <p className="eyebrow">Profile Information</p>
          <h3>Juella Marizz Mabalay</h3>
          <p>Psychology student • wellness-focused professional</p>
        </div>
        <div className="profile-meta">
          <span>Member since 2026</span>
          <span>Verified account</span>
        </div>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <aside className="sidebar">
        <a className="logo" href="#home" onClick={() => handleSectionChange('home')}>
          <span className="logo-mark">JM</span>
          <div>
            <strong>Juella Marizz</strong>
            <small>Portfolio</small>
          </div>
        </a>

        <nav className="site-nav" aria-label="Sidebar navigation">
          {navItems.map((item) => {
            if (item.id === 'settings') {
              return (
                <div className="nav-group" key={item.id}>
                  <button
                    className={`nav-link settings-trigger ${activeSection === 'settings' ? 'active' : ''}`}
                    type="button"
                    aria-expanded={settingsOpen}
                    onClick={() => {
                      setSettingsOpen((previous) => !previous)
                      setActiveSection('settings')
                    }}
                  >
                    <span className="nav-link-text">
                      <span className="nav-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="submenu-caret">▾</span>
                  </button>
                  <div className={`settings-submenu ${settingsOpen ? 'is-open' : ''}`}>
                    <button
                      className={`submenu-item account-trigger ${accountOpen ? 'active' : ''}`}
                      type="button"
                      aria-expanded={accountOpen}
                      onClick={() => setAccountOpen((previous) => !previous)}
                    >
                      <span className="nav-icon">🔐</span>
                      <span>Account</span>
                    </button>
                    <div className={`account-submenu ${accountOpen ? 'is-open' : ''}`}>
                      <button
                        className={`submenu-item ${settingsView === 'profile' ? 'active' : ''}`}
                        type="button"
                        onClick={() => setSettingsView('profile')}
                      >
                        Profile Information
                      </button>
                      <button
                        className={`submenu-item ${settingsView === 'password' ? 'active' : ''}`}
                        type="button"
                        onClick={() => setSettingsView('password')}
                      >
                        Change Password
                      </button>
                    </div>
                    <label className="submenu-item theme-item" htmlFor="sidebarThemeToggle">
                      <span>
                        <span className="nav-icon">🌙</span>
                        Dark Mode
                      </span>
                      <input
                        id="sidebarThemeToggle"
                        className="theme-switch"
                        type="checkbox"
                        checked={manualTheme === 'dark'}
                        onChange={(event) => setManualTheme(event.target.checked ? 'dark' : 'light')}
                      />
                    </label>
                  </div>
                </div>
              )
            }

            return (
              <button
                key={item.id}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                type="button"
                onClick={() => handleSectionChange(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">Currently</p>
          <h3>Building a future in psychology and care</h3>
          <p>Focused on growth, mental wellness, and meaningful service.</p>
        </div>
      </aside>

      <main className="content-area">
        {activeSection === 'home' && (
          <section className={`hero-panel card ${effectiveTheme === 'dark' ? 'hero-dark' : ''}`}>
            <div className="hero-copy">
              <p className="eyebrow">Aspiring psychologist • compassionate learner</p>
              <h1>Hi, I’m Juella Marizz Mabalay.</h1>
              <p className="lead">
                
                I’m a student who believes that growth, empathy, and purpose can shape a meaningful
                life. My goal is to build a future where I can support people through understanding
                and care.
              </p>
           <div className="social-icons">

<a 
href="https://facebook.com/"
target="_blank"
rel="noopener noreferrer"
>
<FaFacebook />
</a>


<a 
href="https://twitter.com/"
target="_blank"
rel="noopener noreferrer"
>
<FaTwitter />
</a>


<a 
href="mailto:juella.mabalay@example.com"
>
<FaEnvelope />
</a>


<a 
href="https://instagram.com/"
target="_blank"
rel="noopener noreferrer"
>
<FaInstagram />
</a>

</div>
              <div className="hero-actions">
                <button className="button primary" type="button" onClick={() => handleSectionChange('contact')}>
                  Let’s connect
                </button>
                <button className="button secondary" type="button" onClick={() => handleSectionChange('about')}>
                  Explore my story
                </button>
              </div>
              <div className="highlights">
                <span>Psychology student</span>
                <span>Mental wellness advocate</span>
                <span>Compassion-driven learner</span>
              </div>
            </div>
            <div
              className="hero-visual"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className={`image-shell ${hovered ? 'is-hovered' : ''}`}>
                <div className={`scene ${effectiveTheme === 'dark' ? 'scene-dark' : 'scene-light'}`} aria-hidden="true">
                  <span className="star star-1" />
                  <span className="star star-2" />
                  <span className="star star-3" />
                  <span className="star star-4" />
                  <span className="star star-5" />
                  <span className="shooting-star" />
                  <span className="sun" />
                  <span className="cloud cloud-1" />
                  <span className="cloud cloud-2" />
                </div>
                <img
                  src={effectiveTheme === 'dark' ? heroImgDark : heroImgLight}
                  alt="Portrait of Juella Marizz Mabalay"
                />
              </div>
            </div>
          </section>
        )}

       {activeSection === 'about' && (
  <>
    <section className="card page-intro">
      <p className="eyebrow">About Me</p>
      <h1>My Life Gallery</h1>
      <p className="lead">
        Explore my personal memories, places, dreams, and experiences.
      </p>
    </section>

    {/* TABS */}
    <div className="about-tabs">
  {aboutTabs.map((tab) => (
    <button
      key={tab.id}
      className={aboutTab === tab.id ? "active" : ""}
      onClick={() => setAboutTab(tab.id)}
    >
      {tab.label}
    </button>
  ))}
</div>
 <div className="gallery-grid">
  {aboutGallery[aboutTab].map((item, index) => (


<div
 className="gallery-card reveal"
 key={index}
 ref={addRevealRef}
>

      <img src={item.img} alt={item.title} />
      <div className="overlay">
        <h3>{item.title}</h3>
      </div>
    </div>
  ))}
</div>

    {/* GALLERY */}
    <div className="info-grid">
      {aboutGallery[aboutTab].map((item, index) => (
        <div className="card" key={index}>
          <img
            src={item.img}
            alt={item.title}
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '12px'
            }}
          />
          <h3>{item.title}</h3>
        </div>
      ))}
    </div>
  </>
)}


        {activeSection === 'business' && (
          <>
            <section className="card page-intro">
              <p className="eyebrow">My Business</p>
              <h1>Mindful Bloom Studio</h1>
              <p className="lead">
                A professional business identity centered on wellness, self-awareness, and
                meaningful personal growth.
              </p>
            </section>

            <div className="info-grid">
              <article className="card">
                <h3>About the Business</h3>
                <p>
                  Mindful Bloom Studio helps individuals discover clarity, confidence, and emotional
                  balance through compassionate support and thoughtful guidance.
                </p>
              </article>
              <article className="card">
                <h3>Mission</h3>
                <p>To create supportive experiences that help people feel understood, strong, and empowered.</p>
              </article>
              <article className="card">
                <h3>Vision</h3>
                <p>To become a trusted space for healing, growth, and compassionate transformation.</p>
              </article>
              <article className="card">
                <h3>Contact Information</h3>
                <p>
                  Email: juella.mabalay@example.com
                  <br />
                  Phone: +63 912 345 6789
                </p>
              </article>
            </div>

            <section className="card details-card">
              <h2>Services Offered</h2>
              <div className="service-grid">
                {serviceCards.map((service) => (
                  <div className="service-card" key={service.title}>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeSection === 'contact' && (
          <>
            <section className="card page-intro">
              <p className="eyebrow">Contact</p>
              <h1>Let’s connect</h1>
              <p className="lead">
                If you would like to connect, collaborate, or share a kind message, I would love to
                hear from you.
              </p>
            </section>

            <div className="contact-grid">
              <div className="card contact-card">
                <h3>Reach me</h3>
                <div className="contact-list">
                  <div>
                    <strong>Email</strong>
                    <p>juella.mabalay@example.com</p>
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <p>+63 912 345 6789</p>
                  </div>
                  <div>
                    <strong>Location</strong>
                    <p>General Tinio, Nueva Ecija</p>
                  </div>
                </div>
              </div>

              <form className="card contact-form" onSubmit={handleContactSubmit}>
                <div className="field-grid">
                  <label className="field">
                    <span>Your Name</span>
                    <input
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={contactForm.name}
                      onChange={(event) =>
                        setContactForm((previous) => ({ ...previous, name: event.target.value }))
                      }
                      required
                    />
                  </label>
                  <label className="field">
                    <span>Your Email</span>
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={contactForm.email}
                      onChange={(event) =>
                        setContactForm((previous) => ({ ...previous, email: event.target.value }))
                      }
                      required
                    />
                  </label>
                </div>
                <label className="field">
                  <span>Your Message</span>
                  <textarea
                    name="message"
                    placeholder="Write a message..."
                    value={contactForm.message}
                    onChange={(event) =>
                      setContactForm((previous) => ({ ...previous, message: event.target.value }))
                    }
                    required
                  />
                </label>
                <div className="form-actions">
                  <button className="button primary" type="submit">
                    Send Message
                  </button>
                  <button
                    className="button secondary"
                    type="button"
                    onClick={() => setContactForm({ name: '', email: '', message: '' })}
                  >
                    Clear
                  </button>
                </div>
                <p className="form-status" aria-live="polite">
                  {contactStatus}
                </p>
              </form>
            </div>
          </>
        )}

        {activeSection === 'settings' && (
          <>
            <section className="card page-intro">
              <p className="eyebrow">Settings</p>
              <h1>Manage your account and experience</h1>
              <p className="lead">
                Choose the information you want to view and personalize your theme from one elegant
                control center.
              </p>
            </section>

            <div className="card settings-card">
              <div className="settings-toolbar">
                <button
                  className={`button secondary ${settingsView === 'profile' ? 'active' : ''}`}
                  type="button"
                  onClick={() => setSettingsView('profile')}
                >
                  Profile Information
                </button>
                <button
                  className={`button secondary ${settingsView === 'password' ? 'active' : ''}`}
                  type="button"
                  onClick={() => setSettingsView('password')}
                >
                  Change Password
                </button>
              </div>
              <div className="settings-view-content">{renderSettingsView()}</div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}