import { LuHeart, LuUsers, LuLeaf } from "react-icons/lu";
import styles from "./About.module.css";
import Feature from "./Feature.jsx";
import aboutImage from "../../assets/service-personal-care.png";

const features = [
  { text: "Compassionate Staff", icon: LuHeart },
  { text: "Small, Family Environment", icon: LuUsers },
  { text: "Personalized Care Plans", icon: LuLeaf },
];

function About() {
  return (
    <section className={styles.about}>
      <div className={styles.imageBox}>
        <img src={aboutImage} alt="A bright, cozy living room with sofas and plants" />
      </div>

      <div className={styles.content}>
        <div className={styles.text}>
          <p className={styles.label}>About Us</p>
          <h2 className={styles.title}>A Place to Call Home</h2>
          <p className={styles.description}>
            Our senior care home is built on the values of compassion, respect,
            and dignity. We provide a warm, family-like environment where
            residents feel safe, valued, and supported every day.
          </p>
        </div>

        <div className={styles.features}>
          {features.map((feature) => (
            <Feature key={feature.text} {...feature} />
          ))}
        </div>

        <a href="#" className={styles.button}>Learn More About Us</a>
      </div>
    </section>
  );
}

export default About;