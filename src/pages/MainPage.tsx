import styles from "./Page.module.css";

export default function MainPage() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Main Page</h2>
      <p className={styles.description}>여기는 메인 페이지입니다.</p>
    </section>
  );
}
