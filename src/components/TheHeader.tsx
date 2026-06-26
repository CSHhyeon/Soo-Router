import { Link } from "../sooRouter";
import styles from "./TheHeader.module.css";
import { NAV_ITEMS } from "../constants/index";

// 각 페이지로 이동할 수 있는 내비게이션
export default function TheHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.logo}>Soo Router</h1>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((nav) => (
            <Link
              key={nav.to}
              to={nav.to}
              className={styles.navLink}
              activeClassName={styles.active}
            >
              {nav.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
