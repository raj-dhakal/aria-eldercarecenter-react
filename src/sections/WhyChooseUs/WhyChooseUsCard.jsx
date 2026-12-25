import styles from "./WhyChooseUsCard.module.css";

function WhyChooseUsCard({ icon: Icon, title }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <Icon aria-hidden="true" />
      </div>
      <p className={styles.title}>{title}</p>
    </div>
  );
}

export default WhyChooseUsCard;