import styles from "./ServiceCard.module.css";

function ServiceCard({ title, description, image, icon: Icon }) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        <Icon aria-hidden="true" />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <img src={image} alt={title} />
    </article>
  );
}

export default ServiceCard;