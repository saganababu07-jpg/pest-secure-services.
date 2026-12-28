
import React, { useState } from "react";
import {
  Menu,
  X,
  ShieldCheck,
  Leaf,
  Bug,
  Home,
  CheckCircle2,
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Sparkles,
  Shield,
  ChevronRight,
  Phone,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "General Pest Control",
    description:
      "Comprehensive pest management solutions to protect your home and workplace from common pests.",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1563207153-f403bf289096?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Termite Control",
    description:
      "Targeted termite inspection and treatment to help protect your property and wooden structures.",
    icon: Home,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.cLNEzsVb2iFPwASpCxFL6gHaE8?r=0&pid=Api&h=220&P=0",
  },
  {
    number: "03",
    title: "Rodent Control",
    description:
      "Rodent management solutions to help maintain a clean, hygienic and protected environment.",
    icon: Bug,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.VxssI2k3DudOd1xCxs7JVQHaE-?r=0&pid=Api&h=220&P=0",
  },
  {
    number: "04",
    title: "Mosquito Control",
    description:
      "Mosquito management solutions designed to reduce breeding areas and improve outdoor comfort.",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "05",
    title: "Bed Bug Control",
    description:
      "Focused bed bug treatment for bedrooms, furniture and other affected areas.",
    icon: Shield,
    image:
      "https://www.pestend.ca/wp-content/uploads/2024/05/what-do-bed-bugs-look-like.jpg",
  },
  {
    number: "06",
    title: "Cockroach Control",
    description:
      "Targeted cockroach treatment for kitchens, bathrooms and other common infestation areas.",
    icon: Bug,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
];

const features = [
  {
    icon: Leaf,
    title: "Eco-Conscious Approach",
    description: "Solutions selected with care and environmental responsibility.",
  },
  {
    icon: ShieldCheck,
    title: "Effective Treatments",
    description: "Treatment recommendations based on the pest and affected area.",
  },
  {
    icon: Sparkles,
    title: "Clean Environments",
    description: "Helping homes and workplaces maintain cleaner surroundings.",
  },
  {
    icon: CheckCircle2,
    title: "Customer Focused",
    description: "Clear communication and service recommendations.",
  },
];

const steps = [
  {
    number: "01",
    title: "Inspection",
    description: "We understand the pest issue and inspect the affected area.",
  },
  {
    number: "02",
    title: "Assessment",
    description: "We identify the pest problem and recommend a suitable treatment.",
  },
  {
    number: "03",
    title: "Treatment",
    description: "The selected pest control treatment is carried out.",
  },
  {
    number: "04",
    title: "Guidance",
    description: "We share preventive guidance to help reduce future pest problems.",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --navy: #071b2c;
  --navy2: #0b263b;
  --green: #75c92f;
  --green-light: #a7e45b;
  --text: #172b20;
  --muted: #68776d;
  --white: #ffffff;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: #f7faf7;
  color: var(--text);
}

button, input, textarea, select { font: inherit; }
a { text-decoration: none; }

.ps-app {
  width: 100%;
  overflow: hidden;
}

.ps-container {
  width: min(1160px, calc(100% - 44px));
  margin: auto;
}

.ps-topbar {
  background: #041321;
  color: #d0dfd6;
  padding: 10px 0;
  font-size: 12px;
}

.ps-topbar-inner,
.ps-topbar-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.ps-topbar-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ps-topbar svg { color: var(--green-light); }

.ps-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(7,27,44,.97);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid rgba(255,255,255,.1);
}

.ps-nav {
  min-height: 88px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.ps-logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.ps-logo-image {
  width: 180px;
  height: 76px;
  object-fit: contain;
  display: block;
  background: white;
  border-radius: 8px;
  padding: 3px;
}

.ps-nav-links {
  display: flex;
  align-items: center;
  gap: 27px;
}

.ps-nav-links a {
  color: #e0eae3;
  font-size: 13px;
  font-weight: 600;
  transition: .25s;
}

.ps-nav-links a:hover { color: var(--green-light); }

.ps-nav-links .ps-nav-cta,
.ps-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
  background: var(--green);
  color: #102311;
  padding: 14px 21px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 800;
  border: 0;
  cursor: pointer;
  transition: .25s;
}

.ps-btn:hover,
.ps-nav-links .ps-nav-cta:hover {
  background: var(--green-light);
  transform: translateY(-2px);
  color: #102311;
}

.ps-menu-button {
  display: none;
  background: transparent;
  color: white;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 8px;
  padding: 9px;
  cursor: pointer;
}

.ps-hero {
  min-height: 660px;
  display: flex;
  align-items: center;
  color: white;
  position: relative;
  background:
    linear-gradient(90deg, rgba(4,19,32,.97) 0%, rgba(4,19,32,.89) 45%, rgba(4,19,32,.32) 100%),
    url('https://images.unsplash.com/photo-1600585154340-be6161a56c0a?w=1800') center/cover;
}

.ps-hero:after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 78% 45%, rgba(117,201,47,.18), transparent 35%);
  pointer-events: none;
}

.ps-hero-content {
  max-width: 720px;
  position: relative;
  z-index: 1;
  padding: 100px 0;
}

.ps-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--green-light);
  background: rgba(117,201,47,.1);
  border: 1px solid rgba(117,201,47,.35);
  padding: 10px 15px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.ps-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green-light);
  box-shadow: 0 0 12px var(--green);
}

.ps-hero h1 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(42px, 6vw, 72px);
  font-weight: 800;
  letter-spacing: -2.5px;
  line-height: 1.1;
  margin: 28px 0 22px;
}

.ps-hero h1 span { color: var(--green-light); }

.ps-hero-description {
  color: #c4d2ca;
  max-width: 570px;
  font-size: 15px;
  line-height: 1.9;
}

.ps-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.ps-btn-outline {
  background: transparent;
  color: white;
  border: 1px solid rgba(255,255,255,.4);
}

.ps-btn-outline:hover {
  background: rgba(255,255,255,.1);
  color: white;
}

.ps-hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 40px;
  font-size: 12px;
  color: #d4e0d8;
}

.ps-hero-points span {
  display: flex;
  align-items: center;
  gap: 7px;
}

.ps-hero-points svg { color: var(--green-light); }

.ps-trust {
  background: var(--green);
  padding: 22px 0;
}

.ps-trust-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}

.ps-trust-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #142515;
  font-weight: 800;
  font-size: 13px;
}

.ps-section { padding: 100px 0; }

.ps-heading {
  max-width: 700px;
  margin: 0 auto 48px;
  text-align: center;
}

.ps-kicker {
  color: #4b9631;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.ps-heading h2,
.ps-about-copy h2 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(30px, 4vw, 45px);
  line-height: 1.2;
  letter-spacing: -1.4px;
  margin: 15px 0;
  color: #142a20;
}

.ps-heading p {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.9;
}

.ps-services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 23px;
}

.ps-service-card {
  background: white;
  border: 1px solid #e5ece4;
  border-radius: 16px;
  overflow: hidden;
  transition: .3s;
  box-shadow: 0 8px 28px rgba(20,50,20,.04);
}

.ps-service-card:hover {
  transform: translateY(-7px);
  border-color: #b7df91;
  box-shadow: 0 18px 42px rgba(20,50,20,.1);
}

.ps-service-image {
  height: 210px;
  position: relative;
  overflow: hidden;
  background: #e7efe5;
}

.ps-service-image.ps-image-fallback {
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #0b263b, #397d36);
}

.ps-service-image.ps-image-fallback::after {
  content: attr(data-title);
  color: #ffffff;
  font-family: 'Manrope', sans-serif;
  font-size: 22px;
  font-weight: 800;
  text-align: center;
  padding: 20px;
}

.ps-service-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: .5s;
}

.ps-service-card:hover .ps-service-image img { transform: scale(1.06); }

.ps-number {
  position: absolute;
  top: 15px;
  left: 15px;
  background: var(--green-light);
  color: #153016;
  border-radius: 7px;
  padding: 7px 11px;
  font-size: 11px;
  font-weight: 800;
}

.ps-service-body { padding: 24px; }

.ps-service-icon {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #eef7e7;
  color: #4b9631;
  margin-bottom: 16px;
}

.ps-service-body h3 {
  font-family: 'Manrope', sans-serif;
  font-size: 18px;
  color: #172c20;
  margin-bottom: 10px;
}

.ps-service-body p {
  font-size: 13px;
  color: #68776d;
  line-height: 1.8;
  min-height: 70px;
}

.ps-service-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #43852d;
  font-size: 12px;
  font-weight: 800;
  margin-top: 17px;
}

.ps-about { background: #edf4eb; }

.ps-about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 65px;
  align-items: center;
}

.ps-about-image-wrap { position: relative; }

.ps-about-image {
  width: 100%;
  height: 470px;
  display: block;
  object-fit: cover;
  border-radius: 18px;
}

.ps-about-stamp {
  position: absolute;
  bottom: 22px;
  right: -18px;
  max-width: 195px;
  background: var(--green-light);
  color: #163018;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,.12);
}

.ps-about-stamp strong {
  display: block;
  font-size: 18px;
  margin-bottom: 5px;
}

.ps-about-stamp span { font-size: 11px; line-height: 1.6; }

.ps-about-copy > p {
  color: #65766a;
  font-size: 14px;
  line-height: 1.95;
  margin: 20px 0 25px;
}

.ps-feature-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.ps-feature {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.ps-feature-icon {
  flex-shrink: 0;
  background: white;
  color: #4b9631;
  border-radius: 10px;
  padding: 10px;
}

.ps-feature h4 {
  color: #1a3022;
  font-size: 13px;
  margin-bottom: 6px;
}

.ps-feature p {
  color: #708074;
  font-size: 11px;
  line-height: 1.7;
}

.ps-process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.ps-process-card {
  background: #f4f8f2;
  border: 1px solid #e4ece1;
  border-radius: 14px;
  padding: 26px 22px;
  transition: .25s;
}

.ps-process-card:hover {
  transform: translateY(-5px);
  border-color: #b5dc91;
}

.ps-process-number {
  color: #9ccf71;
  font-family: 'Manrope', sans-serif;
  font-weight: 800;
  font-size: 36px;
}

.ps-process-card h3 {
  color: #183020;
  font-size: 17px;
  margin: 14px 0 10px;
}

.ps-process-card p {
  color: #718075;
  font-size: 12px;
  line-height: 1.8;
}

.ps-cta {
  padding: 80px 0;
  color: white;
  background:
    linear-gradient(90deg, rgba(4,19,32,.97), rgba(4,19,32,.86)),
    url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600') center/cover;
}

.ps-cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.ps-cta h2 {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1.2;
  margin: 14px 0;
}

.ps-cta p {
  color: #c1d0c6;
  font-size: 14px;
  line-height: 1.8;
  max-width: 600px;
}

.ps-contact { background: #f4f8f3; }

.ps-contact-grid {
  display: grid;
  grid-template-columns: .85fr 1.15fr;
  gap: 30px;
}

.ps-contact-info {
  background: #0a2638;
  color: white;
  border-radius: 17px;
  padding: 35px;
}

.ps-contact-info h2 {
  font-family: 'Manrope', sans-serif;
  font-size: 29px;
  line-height: 1.25;
  margin: 15px 0;
}

.ps-contact-info > p {
  color: #bdcec5;
  font-size: 13px;
  line-height: 1.9;
  margin-bottom: 28px;
}

.ps-contact-detail {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin: 24px 0;
}

.ps-contact-detail-icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  background: rgba(117,201,47,.13);
  color: var(--green-light);
  border-radius: 10px;
}

.ps-contact-detail strong {
  display: block;
  font-size: 13px;
  margin-bottom: 5px;
}

.ps-contact-detail span {
  color: #c2d2c8;
  font-size: 12px;
  line-height: 1.7;
}

.ps-contact-form {
  background: white;
  border: 1px solid #e2ebe1;
  border-radius: 17px;
  padding: 35px;
  box-shadow: 0 10px 30px rgba(20,50,20,.04);
}

.ps-contact-form h3 {
  font-family: 'Manrope', sans-serif;
  color: #183124;
  font-size: 24px;
  margin-bottom: 8px;
}

.ps-contact-form > p {
  color: #718075;
  font-size: 12px;
  line-height: 1.8;
  margin-bottom: 24px;
}

.ps-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.ps-form-group { margin-bottom: 17px; }

.ps-form-group label {
  display: block;
  color: #34483b;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 8px;
}

.ps-form-group input,
.ps-form-group textarea,
.ps-form-group select {
  width: 100%;
  padding: 13px;
  border: 1px solid #dfe8df;
  border-radius: 8px;
  outline: none;
  background: #fbfdfb;
  color: #1d3024;
  font-size: 13px;
}

.ps-form-group input:focus,
.ps-form-group textarea:focus,
.ps-form-group select:focus {
  border-color: #80bd50;
  box-shadow: 0 0 0 3px rgba(128,189,80,.12);
}

.ps-form-group textarea {
  min-height: 110px;
  resize: vertical;
}

.ps-form-submit { width: 100%; }

.ps-footer {
  background: #041321;
  color: white;
  padding: 60px 0 22px;
}

.ps-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 45px;
  padding-bottom: 40px;
}

.ps-footer-about p {
  color: #aebeb4;
  font-size: 12px;
  line-height: 1.9;
  margin-top: 18px;
  max-width: 340px;
}

.ps-footer h4 {
  color: var(--green-light);
  font-size: 13px;
  margin-bottom: 18px;
}

.ps-footer-links {
  display: grid;
  gap: 13px;
}

.ps-footer-links a {
  color: #c0cec4;
  font-size: 12px;
  transition: .2s;
}

.ps-footer-links a:hover { color: var(--green-light); }

.ps-footer-bottom {
  border-top: 1px solid rgba(255,255,255,.13);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: #91a397;
  font-size: 11px;
}

.ps-floating-contact {
  position: fixed;
  z-index: 90;
  bottom: 22px;
  right: 22px;
  background: #25d366;
  color: #082514;
  padding: 14px 18px;
  border-radius: 40px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
  font-weight: 800;
  box-shadow: 0 8px 25px rgba(0,0,0,.2);
}

@media(max-width: 950px) {
  .ps-nav-links { gap: 14px; }
  .ps-nav-links a { font-size: 11px; }
  .ps-nav-links .ps-nav-cta { padding: 12px; }
  .ps-about-grid { gap: 35px; }
  .ps-process-grid { grid-template-columns: repeat(2, 1fr); }
}

@media(max-width: 700px) {
  .ps-topbar-inner {
    justify-content: center;
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .ps-topbar-group {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 8px 16px;
  }

  .ps-nav { min-height: 75px; }
  .ps-logo-image { width: 145px; height: 62px; }

  .ps-menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ps-nav-links {
    display: none;
    position: absolute;
    top: 75px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 10px 22px 20px;
    background: #071b2c;
  }

  .ps-nav-links.ps-open { display: flex; }

  .ps-nav-links a {
    padding: 14px 0;
    border-bottom: 1px solid rgba(255,255,255,.1);
    font-size: 13px;
  }

  .ps-nav-links .ps-nav-cta {
    margin-top: 12px;
    justify-content: center;
  }

  .ps-hero { min-height: 590px; }
  .ps-hero-content { padding: 75px 0; }
  .ps-hero h1 { letter-spacing: -1.5px; }
  .ps-hero-description { font-size: 14px; }
  .ps-hero-points { gap: 13px; }

  .ps-section { padding: 72px 0; }

  .ps-services-grid { grid-template-columns: 1fr; }
  .ps-service-image { height: 225px; }

  .ps-about-grid,
  .ps-contact-grid { grid-template-columns: 1fr; }

  .ps-about-image { height: 340px; }
  .ps-about-stamp { right: 10px; }

  .ps-feature-list { grid-template-columns: 1fr; }
  .ps-process-grid { grid-template-columns: 1fr; }

  .ps-cta-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .ps-form-row { grid-template-columns: 1fr; gap: 0; }

  .ps-contact-info,
  .ps-contact-form { padding: 25px; }

  .ps-footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .ps-footer-bottom { flex-direction: column; }

  .ps-floating-contact {
    right: 12px;
    bottom: 12px;
  }
}
`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const service = data.get("service");
    const message = data.get("message");

    const whatsappMessage =
      `Hello Pest Secure Services! I would like to enquire about your service.\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Required Service: ${service}\n` +
      `Message: ${message}`;

    // Open WhatsApp Web in the current tab to avoid the browser's
    // external-app launch prompt where possible.
    const whatsappURL =
      `https://web.whatsapp.com/send/?phone=918148535688&text=${encodeURIComponent(whatsappMessage)}`;

    window.location.assign(whatsappURL);
  }

  return (
    <div className="ps-app">
      <style>{styles}</style>

      {/* TOP BAR */}
      <div className="ps-topbar">
        <div className="ps-container ps-topbar-inner">
          <div className="ps-topbar-group">
            <span className="ps-topbar-item">
              <MapPin size={14} />
              Coimbatore, Tamil Nadu
            </span>

            <span className="ps-topbar-item">
              <Clock size={14} />
              Contact us for service timings
            </span>
          </div>

          <div className="ps-topbar-group">
            <a className="ps-topbar-item" href="tel:9043535688" style={{ color: "inherit" }}>
              <Phone size={14} />
              9043535688
            </a>
            <a className="ps-topbar-item" href="tel:8148535688" style={{ color: "inherit" }}>
              <Phone size={14} />
              8148535688
            </a>
            <a className="ps-topbar-item" href="mailto:pestsecurecbe@gmail.com" style={{ color: "inherit" }}>
              <Mail size={14} />
              pestsecurecbe@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="ps-header">
        <div className="ps-container ps-nav">

          <a className="ps-logo" href="#home" onClick={closeMenu}>
            <img
              src="/pest-secure-logo.png"
              alt="Pest Secure Services - Pest Free Healthy Living"
              className="ps-logo-image"
            />
          </a>

          <button
            className="ps-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={`ps-nav-links ${menuOpen ? "ps-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#process" onClick={closeMenu}>Our Process</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="ps-nav-cta" href="#contact" onClick={closeMenu}>
              Get a Quote <ArrowRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="ps-hero" id="home">
          <div className="ps-container">
            <div className="ps-hero-content">

              <div className="ps-eyebrow">
                <span className="ps-dot"></span>
                SAFE · EFFECTIVE · ECO-FRIENDLY
              </div>

              <h1>
                Protect Your Space.
                <br />
                <span>Live Pest Free.</span>
              </h1>

              <p className="ps-hero-description">
                Create a cleaner, healthier and more comfortable environment
                with pest management solutions from Pest Secure Services.
                Your space deserves dependable protection.
              </p>

              <div className="ps-hero-actions">
                <a href="#services" className="ps-btn">
                  Explore Our Services <ArrowRight size={17} />
                </a>

                <a href="#contact" className="ps-btn ps-btn-outline">
                  Contact Us <MessageCircle size={16} />
                </a>
              </div>

              <div className="ps-hero-points">
                <span><CheckCircle2 size={16} /> Home Protection</span>
                <span><CheckCircle2 size={16} /> Workplace Care</span>
                <span><CheckCircle2 size={16} /> Focused Treatments</span>
              </div>

            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="ps-trust">
          <div className="ps-container ps-trust-inner">
            <div className="ps-trust-item">
              <ShieldCheck size={22} /> Safe Approach
            </div>
            <div className="ps-trust-item">
              <Leaf size={22} /> Eco-Conscious Care
            </div>
            <div className="ps-trust-item">
              <Bug size={22} /> Targeted Pest Control
            </div>
            <div className="ps-trust-item">
              <Home size={22} /> Home & Business
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="ps-section" id="services">
          <div className="ps-container">

            <div className="ps-heading">
              <span className="ps-kicker">OUR SERVICES</span>
              <h2>Complete Protection Against Unwanted Pests</h2>
              <p>
                Explore our pest control services designed to address
                common pest problems in residential and commercial spaces.
              </p>
            </div>

            <div className="ps-services-grid">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article className="ps-service-card" key={service.number}>
                    <div className="ps-service-image" data-title={service.title}>
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.parentElement.classList.add("ps-image-fallback");
                        }}
                      />
                      <span className="ps-number">{service.number}</span>
                    </div>

                    <div className="ps-service-body">
                      <div className="ps-service-icon">
                        <Icon size={23} />
                      </div>

                      <h3>{service.title}</h3>
                      <p>{service.description}</p>

                      <a href="#contact" className="ps-service-link">
                        Enquire Now <ChevronRight size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </section>

        {/* ABOUT */}
        <section className="ps-section ps-about" id="about">
          <div className="ps-container ps-about-grid">

            <div className="ps-about-image-wrap">
              <img
                className="ps-about-image"
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100"
                alt="Clean and comfortable home interior"
                loading="lazy"
              />

              <div className="ps-about-stamp">
                <strong>Pest Free</strong>
                <span>Healthy Living starts with a protected space.</span>
              </div>
            </div>

            <div className="ps-about-copy">
              <span className="ps-kicker">ABOUT PEST SECURE</span>

              <h2>Your Space Matters. Protect It with Care.</h2>

              <p>
                Pest Secure Services is focused on helping homes and
                workplaces address unwanted pest problems through suitable
                pest management solutions. We believe in understanding the
                problem, recommending appropriate treatments and sharing
                practical preventive guidance.
              </p>

              <div className="ps-feature-list">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div className="ps-feature" key={feature.title}>
                      <div className="ps-feature-icon">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>

        {/* PROCESS */}
        <section className="ps-section" id="process">
          <div className="ps-container">

            <div className="ps-heading">
              <span className="ps-kicker">HOW WE WORK</span>
              <h2>A Clear and Simple Process</h2>
              <p>
                We follow a straightforward approach to understand your
                requirements and recommend suitable pest control solutions.
              </p>
            </div>

            <div className="ps-process-grid">
              {steps.map((step) => (
                <article className="ps-process-card" key={step.number}>
                  <div className="ps-process-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="ps-cta">
          <div className="ps-container ps-cta-inner">
            <div>
              <span className="ps-kicker">TAKE THE FIRST STEP</span>
              <h2>Ready to Make Your Space Pest Free?</h2>
              <p>
                Tell us about your pest problem. Contact Pest Secure Services
                to discuss a suitable solution.
              </p>
            </div>

            <a href="#contact" className="ps-btn">
              Request an Enquiry <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="ps-section ps-contact" id="contact">
          <div className="ps-container">

            <div className="ps-heading">
              <span className="ps-kicker">GET IN TOUCH</span>
              <h2>Let's Talk About Your Pest Problem</h2>
              <p>
                Contact our team to enquire about pest control services
                for your home or workplace.
              </p>
            </div>

            <div className="ps-contact-grid">

              <div className="ps-contact-info">
                <span className="ps-kicker">CONTACT DETAILS</span>

                <h2>We'd Love to Hear From You.</h2>

                <p>
                  Share your requirements with us. We'll help you understand
                  the next steps for your pest control enquiry.
                </p>

                <div className="ps-contact-detail">
                  <div className="ps-contact-detail-icon">
                    <Phone size={19} />
                  </div>
                  <div>
                    <strong>Contact Number 1</strong>
                    <a href="tel:9043535688" style={{ color: "#c2d2c8" }}>
                      9043535688
                    </a>
                  </div>
                </div>

                <div className="ps-contact-detail">
                  <div className="ps-contact-detail-icon">
                    <Phone size={19} />
                  </div>
                  <div>
                    <strong>Contact Number 2</strong>
                    <a href="tel:8148535688" style={{ color: "#c2d2c8" }}>
                      8148535688
                    </a>
                  </div>
                </div>

                <div className="ps-contact-detail">
                  <div className="ps-contact-detail-icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <strong>Email Address</strong>
                    <span>pestsecurecbe@gmail.com</span>
                  </div>
                </div>

                <div className="ps-contact-detail">
                  <div className="ps-contact-detail-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <strong>Service Location</strong>
                    <span>Coimbatore, Tamil Nadu, India</span>
                  </div>
                </div>

                <div className="ps-contact-detail">
                  <div className="ps-contact-detail-icon">
                    <Clock size={19} />
                  </div>
                  <div>
                    <strong>Service Enquiries</strong>
                    <span>Contact us to discuss availability and timings.</span>
                  </div>
                </div>
              </div>

              <form className="ps-contact-form" onSubmit={handleSubmit}>
                <h3>Send an Enquiry</h3>

                <p>
                  Complete the details below. WhatsApp will open with your
                  enquiry prepared for our enquiry team.
                </p>

                <div className="ps-form-row">
                  <div className="ps-form-group">
                    <label htmlFor="ps-name">Your Name *</label>
                    <input
                      id="ps-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="ps-form-group">
                    <label htmlFor="ps-email">Email Address *</label>
                    <input
                      id="ps-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="ps-form-row">
                  <div className="ps-form-group">
                    <label htmlFor="ps-phone">Phone Number *</label>
                    <input
                      id="ps-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="ps-form-group">
                    <label htmlFor="ps-service">Required Service *</label>
                    <select
                      id="ps-service"
                      name="service"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>Select a service</option>
                      {services.map((service) => (
                        <option
                          key={service.number}
                          value={service.title}
                        >
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="ps-form-group">
                  <label htmlFor="ps-message">Describe Your Pest Problem *</label>
                  <textarea
                    id="ps-message"
                    name="message"
                    placeholder="Tell us about your requirements..."
                    required
                  />
                </div>

                <button type="submit" className="ps-btn ps-form-submit">
                  Send Enquiry <ArrowRight size={17} />
                </button>
              </form>

            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ps-footer">
        <div className="ps-container">

          <div className="ps-footer-grid">
            <div className="ps-footer-about">
              <a className="ps-logo" href="#home">
                <img
                  src="/pest-secure-logo.png"
                  alt="Pest Secure Services"
                  className="ps-logo-image"
                />
              </a>

              <p>
                Safe, effective and eco-conscious pest management solutions.
                Helping create cleaner and more comfortable spaces.
                <br /><br />
                Pest Free • Healthy Living
              </p>
            </div>

            <div>
              <h4>QUICK LINKS</h4>
              <div className="ps-footer-links">
                <a href="#home">Home</a>
                <a href="#services">Our Services</a>
                <a href="#about">About Us</a>
                <a href="#process">Our Process</a>
                <a href="#contact">Contact Us</a>
              </div>
            </div>

            <div>
              <h4>OUR SERVICES</h4>
              <div className="ps-footer-links">
                {services.map((service) => (
                  <a href="#services" key={service.number}>
                    {service.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="ps-footer-bottom">
            <span>
              © {new Date().getFullYear()} Pest Secure Services. All rights reserved.
            </span>
            <span>Designed for Pest Free • Healthy Living.</span>
          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP ENQUIRY - ALL ENQUIRIES GO TO 8148535688 */}
      <a
        className="ps-floating-contact"
        href="https://web.whatsapp.com/send/?phone=918148535688&text=Hello%20Pest%20Secure%20Services%2C%20I%20would%20like%20to%20make%20an%20enquiry."
        aria-label="Chat with Pest Secure Services on WhatsApp"
      >
        <MessageCircle size={18} />
        WhatsApp Enquiry
      </a>
    </div>
  );
}
