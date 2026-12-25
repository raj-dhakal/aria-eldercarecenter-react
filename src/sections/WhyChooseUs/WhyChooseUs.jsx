import { FiUsers, FiHome, FiHeart } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";
import styles from "./WhyChooseUs.module.css";
import WhyChooseUsCard from "./WhyChooseUsCard.jsx";

function WhyChooseUs() {
  const services = [
    {
      icon: FiUsers,
      title: "Experienced and Caring Team",
    },
    {
      icon: FiHome,
      title: "Safe and Comfortable Living Environment",
    },
    {
      icon: FiHeart,
      title: "Engaging Activities and Social Opportunities",
    },
    {
      icon: LuLeaf,
      title: "Personalized Attention for Every Resident",
    },
  ];
  return (
    <section className={styles.whyChooseUs}>
      <div className={styles.header}>
        <p className={styles.label}>Why Choose Us</p>
        <h2 className={styles.title}>More Than Just Care</h2>
      </div>

      <div className={styles.grid}>
        {services.map((service) => (
          <WhyChooseUsCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
export default WhyChooseUs;
