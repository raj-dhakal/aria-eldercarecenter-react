import { FiCalendar } from "react-icons/fi";
import styles from "./ScheduleBanner.module.css";

function ScheduleBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={styles.title}>Schedule a Tour Today</h2>
          <p className={styles.subtitle}>
            Come see our home, meet our staff, and learn how we can support your
            loved one.
          </p>
        </div>

        <a href="#" className={styles.button}>
          <FiCalendar aria-hidden="true" />
          Schedule a Tour
        </a>
      </div>
    </section>
  );
}

export default ScheduleBanner;