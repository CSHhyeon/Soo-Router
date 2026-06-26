import { useParams } from "../sooRouter";
import styles from "./Page.module.css";
import type { Params } from "../sooRouter";

interface UserParams extends Params {
  userId: string;
}

export default function UserPage() {
  const { userId } = useParams<UserParams>();

  return (
    <section className={styles.page}>
      <h2 className={styles.title}>User Page</h2>
      <p className={styles.description}>여기는 {userId} 유저 페이지입니다.</p>
    </section>
  );
}
