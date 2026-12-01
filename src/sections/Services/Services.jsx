import styles from "./Services.module.css";
import ServiceCard from "./ServiceCard.jsx";

function Services() {
  const serviceCardFields = [
    {
      title: "Personal Care",
      description:
        "Assistance with daily living activities in a respectful and caring environment.",
    },
    {
      title: "Companionship",
      description:
        "Meaningful engagement and social activities to promote well-being.",
    },
    {
      title: "Health & Safety",
      description: "A secure home with continuous support and peace of mind.",
    },
    {
      title: "Homemade Meals",
      description:
        "Nutritious and delicious meals prepared with care for a healthy lifestyle.",
    },
  ];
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
        {serviceCardFields.map((field) => (
          <ServiceCard
            key={field.title}
            title={field.title}
            description={field.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
