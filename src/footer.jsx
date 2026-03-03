import "./footer.css";
import { FaFacebook, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AIChatbot from "./chatbox";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (

    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
      >
  
    <img src="/images/CH10.jpg" alt="Adoka College Logo" className="footer-logo" />
      
      {/* Left Section – Logo + Address */}
      <div className="footer-section">
        {/* <img src="/images/CH10.jpg" alt="Adoka College Logo" className="footer-logo" /> */}

        <h3 className="footer-title">
          <FaMapMarkerAlt style={{ marginRight: "8px", color: "gold" }} />
          School Address:
        </h3>
        <p>Ogodumu II Adoka (Abuja Expressway), P.O. BOX 280, Otukpo, Benue State, Nigeria</p>

        <h3 className="footer-title">
          <FaEnvelope style={{ marginRight: "8px", color: "gold" }} />
          Email:
        </h3>
        <p>adokacollege@gmail.com</p>

        <h3 className="footer-title">
          <FaPhoneAlt style={{ marginRight: "8px", color: "gold" }} />
          Call Us:
        </h3>
        <p>+234 803 600 8673,<br/>+234 816 447 7034,<br/>+234 803 649 0639</p>
      </div>

      {/* Middle Section – Quick Links */}
      <div className="footer-section">
        <h3 className="footer-title">Quick Links</h3>
        <ul className="footer-links">
          <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
          <li><Link to="/about" onClick={scrollToTop}>About</Link></li>
          <li><Link to="/admission" onClick={scrollToTop}>Admission</Link></li>
          <li><Link to="/contact" onClick={scrollToTop}>Contact Us</Link></li>
          {/* <li><Link to="/privacy" onClick={scrollToTop}>Privacy Policy</Link></li> */}
        </ul>
      </div>

      {/* Right Section – Departments */}
      <div className="footer-section">
        <h3 className="footer-title">Departments</h3>
        <ul className="footer-links">
          <li>Public Health </li>
          <li>Health Technician</li>
          <li>Environmental Health</li>
          <li>Health Record Assistant</li>
          <li>Pharmaceutical Technology</li>
          <li>Medical Laboratory Technician</li>
          <li>Science Laboratory Technology</li>
          <li>Community Health Extension worker (CHEW),(JCHEW)</li>
          <li style={{textAlign:"start",display:"block"}}>Health Information Management</li>
        </ul>
      </div>
      
        {/* Social Media */}
      <div className="footer-section">
        <h3 className="footer-title">Follow Us</h3>
        <div className="social-icons">
  <a 
    href="https://web.facebook.com/profile.php?id=100078674626567" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FaFacebook />
  </a>

  <a 
    href="https://wa.me/2348036008673" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FaWhatsapp />
  </a>
</div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p><em>© 2025 Adoka College of Health Science & Technology — All Rights Reserved</em></p>
      </div>
    </motion.footer>
  );
}

