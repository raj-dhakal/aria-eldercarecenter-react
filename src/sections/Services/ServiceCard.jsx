import styles from './ServiceCard.module.css';

function ServiceCard({ title, description, image }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <img src={image} alt={title} />
    </article>
  );
}

export default ServiceCard;
