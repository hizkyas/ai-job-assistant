import Link from 'next/link';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className="gradient-text">JobAssistant</span>
      </div>
      <nav className={styles.nav}>
        <Link href="/" className={styles.navLink}>Dashboard</Link>
        <Link href="/profile" className={styles.navLink}>Profile</Link>
        <Link href="/analyzer" className={styles.navLink}>AI Analysis</Link>
        <Link href="/tailor" className={styles.navLink}>Tailored Answers</Link>
      </nav>
      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}></div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>Candidate Name</p>
            <p className={styles.userStatus}>Status: Active</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
