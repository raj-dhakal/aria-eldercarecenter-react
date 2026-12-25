import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./Testimonials.module.css";

// TODO: replace with REAL quotes from families (with their permission) before launch
const testimonials = [
  {
    quote:
      "The care and kindness my mother receives here is incredible. We have peace of mind knowing she is happy, safe, and well cared for.",
    author: "Family Member",
  },
  {
    quote:
      "The staff treat my father like family. He looks forward to every day now.",
    author: "Family Member",
  },
  {
    quote:
      "A warm, small home with personal attention. Exactly what we were looking for.",
    author: "Family Member",
  },
  {
    quote:
      "They always keep us updated and make us feel welcome whenever we visit.",
    author: "Family Member",
  },
];

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  function showPrevious() {
    setCurrent((current - 1 + total) % total);
  }

  function showNext() {
    setCurrent((current + 1) % total);
  }

  const { quote, author } = testimonials[current];

  return (
    <section className={styles.testimonials}>
      <div className={styles.header}>
        <p className={styles.label}>Testimonials</p>
        <h2 className={styles.title}>What Families Say</h2>
      </div>

      <div className={styles.slider}>
        <button className={styles.arrow} onClick={showPrevious} aria-label="Previous testimonial">
          <FiChevronLeft aria-hidden="true" />
        </button>

        <blockquote className={styles.card} aria-live="polite">
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <p className={styles.quote}>{quote}</p>
          <footer className={styles.author}>— {author}</footer>
        </blockquote>

        <button className={styles.arrow} onClick={showNext} aria-label="Next testimonial">
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className={styles.dots}>
        {testimonials.map((item, index) => (
          <button
            key={index}
            className={index === current ? `${styles.dot} ${styles.active}` : styles.dot}
            onClick={() => setCurrent(index)}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;