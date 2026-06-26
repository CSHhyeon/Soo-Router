import styles from "./Page.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>404 NotFound Page</h2>
      <p className={styles.description}>존재하지 않는 페이지입니다.</p>
    </section>
  );
}
