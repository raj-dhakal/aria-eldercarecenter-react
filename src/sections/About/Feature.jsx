import styles from "./Feature.module.css";

function Feature({ text, icon: Icon }) {
  return (
    <div className={styles.feature}>
      <span className={styles.icon}>
        <Icon aria-hidden="true" />
      </span>
      <p className={styles.text}>{text}</p>
    </div>
  );
}

export default Feature;