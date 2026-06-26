import styles from "./Page.module.css";

export default function TestPage() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Test Page</h2>
      <p className={styles.description}>여기는 테스트 페이지입니다.</p>
    </section>
  );
}
