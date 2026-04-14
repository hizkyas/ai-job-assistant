import styles from './profile.module.css';

export default function ProfilePage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className="gradient-text">Your Digital Identity</h1>
        <p>This profile is your agent's source of truth for all job applications.</p>
      </header>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={`${styles.idCard} card glass`}>
            <div className={styles.avatarLarge}></div>
            <h3>Candidate Name</h3>
            <p className={styles.roleTitle}>Frontend Engineer</p>
            <div className={styles.completeness}>
              <div className={styles.bar}>
                <div className={styles.fill} style={{ width: '85%' }}></div>
              </div>
              <span>85% Complete</span>
            </div>
          </div>
          
          <nav className={styles.sectionsNav}>
            <button className={styles.navItemActive}>Personal Info</button>
            <button className={styles.navItem}>Work Experience</button>
            <button className={styles.navItem}>Education</button>
            <button className={styles.navItem}>Skills & Tags</button>
          </nav>
        </aside>

        <main className={`${styles.mainContent} card`}>
          <section className={styles.section}>
            <h2>Personal Information</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label>Phone Number</label>
                <input type="tel" placeholder="+1 234 567 890" className={styles.input} />
              </div>
              <div className={styles.inputGroup}>
                <label>Location</label>
                <input type="text" placeholder="San Francisco, CA" className={styles.input} />
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2>Professional Bio</h2>
            <textarea 
              className={styles.textarea} 
              placeholder="Tell your agent about your career goals and values..."
              rows={6}
            ></textarea>
          </section>

          <div className={styles.actions}>
            <button className="glow-button">Save Profile</button>
            <button className={styles.secondaryAction}>Export JSON</button>
          </div>
        </main>
      </div>
    </div>
  );
}
