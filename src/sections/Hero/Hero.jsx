import styles from "./Hero.module.css";
import heroImage from "../../assets/hero-section.jpg";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.label}>Compassionate care. Brighter days.</p>
        <h1 className={styles.title}>
          A Safe and Loving Home for Your Loved Ones
        </h1>
        <p className={styles.subtitle}>
          We provide personalized care, a warm community, and a higher quality
          of life for seniors.
        </p>
        <div className={styles.buttons}>
          <a href="#" className={styles.primaryButton}>
            Explore Our Services
          </a>
          <a href="#" className={styles.secondaryButton}>
            Schedule a Tour
          </a>
        </div>
      </div>
      <div className={styles.imageBox}>
        <img
          src={heroImage}
          alt="A doctor showing an older man his scan results on a tablet"
        />

        <div className={styles.badge}>
          <p className={styles.badgeTitle}>Compassion</p>
          <p>Respect</p>
          <p>Dignity</p>
          <p>Always</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
