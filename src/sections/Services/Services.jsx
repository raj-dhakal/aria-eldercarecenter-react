import { FiHeart, FiUsers, FiShield, FiHome } from "react-icons/fi";
import styles from "./Services.module.css";
import ServiceCard from "./ServiceCard.jsx";
import personalCareImg from "../../assets/service-personal-care.png";
import companionshipImg from "../../assets/service-companionship.png";
import healthSafetyImg from "../../assets/service-health-safety.png";
import homemadeMealsImg from "../../assets/service-homemade-meals.png";

const services = [
  {
    title: "Personal Care",
    description:
      "Assistance with daily living activities in a respectful and caring environment.",
    image: personalCareImg,
    icon: FiHeart,
  },
  {
    title: "Companionship",
    description:
      "Meaningful engagement and social activities to promote well-being.",
    image: companionshipImg,
    icon: FiUsers,
  },
  {
    title: "Health & Safety",
    description: "A secure home with continuous support and peace of mind.",
    image: healthSafetyImg,
    icon: FiShield,
  },
  {
    title: "Homemade Meals",
    description:
      "Nutritious and delicious meals prepared with care for a healthy lifestyle.",
    image: homemadeMealsImg,
    icon: FiHome,
  },
];

function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.header}>
        <p className={styles.label}>Our Services</p>
        <h2 className={styles.title}>Quality Care for a Better Tomorrow</h2>
        <p className={styles.subtitle}>
          We offer a range of personalized services to meet the unique needs of
          each resident.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}

export default Services;