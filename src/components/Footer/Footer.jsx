import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";
import logo from "../../assets/aecc-logo.svg";

const quickLinks = ["Home", "About", "Services", "Our Home", "Testimonials", "Contact"];

const socialLinks = [
  { name: "Facebook", icon: FaFacebook, url: "#" },
  { name: "Instagram", icon: FaInstagram, url: "#" },
  { name: "YouTube", icon: FaYoutube, url: "#" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* 1. Logo */}
        <div className={styles.brand}>
          <img src={logo} alt="Aria Elder Care Center logo" />
          <div>
            <p className={styles.brandName}>Aria Elder Care</p>
            <p className={styles.tagline}>A Brighter Tomorrow</p>
          </div>
        </div>

        {/* 2. Quick Links */}
        <nav aria-label="Footer">
          <h3 className={styles.heading}>Quick Links</h3>
          <ul className={styles.linkList}>
            {quickLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. Contact */}
        <div>
          <h3 className={styles.heading}>Contact Us</h3>
          <address className={styles.contact}>
            <p>
              <FiMapPin aria-hidden="true" />
              <span>123 Care Home Lane<br />Your City, State 12345</span>
            </p>
            <p>
              <FiPhone aria-hidden="true" />
              <a href="tel:+17633989244">(763) 398-9244</a>
            </p>
            <p>
              <FiMail aria-hidden="true" />
              <a href="mailto:info@ariaeldercare.com">info@ariaeldercare.com</a>
            </p>
          </address>
        </div>

        {/* 4. Social */}
        <div>
          <h3 className={styles.heading}>Follow Us</h3>
          <div className={styles.social}>
            {socialLinks.map(({ name, icon: Icon, url }) => (
              <a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Aria Elder Care. All rights reserved.</p>
        <p>
          <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;