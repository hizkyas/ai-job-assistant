import styles from './page.module.css';

export default function Home() {
  const stats = [
    { label: 'Total Applications', value: '12', trend: '+2 this week' },
    { label: 'Average Match Score', value: '84%', trend: 'High' },
    { label: 'Interview Requests', value: '3', trend: 'Active' },
    { label: 'Rejected', value: '2', trend: 'N/A' },
  ];

  const applications = [
    { company: 'Google', role: 'Frontend Engineer', status: 'Interview', score: 92 },
    { company: 'Meta', role: 'Application Platform Engineer', status: 'Submitted', score: 78 },
    { company: 'OpenAI', role: 'AI Agent Architect', status: 'Submitted', score: 88 },
  ];

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1 className="gradient-text">Welcome back, Agent Explorer</h1>
        <p>Your AI co-pilot has analyzed 3 new job postings today.</p>
      </header>

      <section className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className="card">
            <p className={styles.statLabel}>{stat.label}</p>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statTrend}>{stat.trend}</p>
          </div>
        ))}
      </section>

      <section className={styles.mainGrid}>
        <div className={`${styles.appsTable} card`}>
          <div className={styles.tableHeader}>
            <h3>Active Applications</h3>
            <button className="glow-button">Track New Job</button>
          </div>
          <div className={styles.applicationsList}>
            {applications.map((app, i) => (
              <div key={i} className={styles.appItem}>
                <div className={styles.appInfo}>
                  <p className={styles.companyName}>{app.company}</p>
                  <p className={styles.roleName}>{app.role}</p>
                </div>
                <div className={styles.appStatus}>
                  <span className={`${styles.statusBadge} ${styles[app.status.toLowerCase()]}`}>
                    {app.status}
                  </span>
                </div>
                <div className={styles.appScore}>
                  <div className={styles.scoreBar}>
                    <div className={styles.scoreFill} style={{ width: `${app.score}%` }}></div>
                  </div>
                  <span className={styles.scoreText}>{app.score}% Match</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.quickAnalysis} card glass`}>
          <h3>Resume-to-JD Scorer</h3>
          <p>Drop a Job URL below to see how well your resume matches.</p>
          <div className={styles.analysisInput}>
            <input type="text" placeholder="https://linkedin.com/jobs/view/..." className={styles.input} />
            <button className="glow-button">Analyze Now</button>
          </div>
        </div>
      </section>
    </div>
  );
}
