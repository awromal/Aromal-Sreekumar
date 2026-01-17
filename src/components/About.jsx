import React from 'react';
import styles from './About.module.css';

const About = () => {
    return (
        <section id="about" className="dark-section">
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.leftCol}>
                        <div className={styles.label}>HELLO</div>
                        <h2 className={styles.title}>I'M AROMAL</h2>
                        <p className={styles.description}>
                            I am a <strong>BCA student</strong> specializing in <strong>backend architecture</strong>.
                            My core expertise lies in designing scalable server-side systems, managing complex data flows, and ensuring system performance.
                        </p>
                        <p className={styles.description}>
                            Focused on <strong>building projects and applications using modern AI tools</strong>, I excel at leveraging AI to accelerate system design, optimize data management, and deliver scalable server-side solutions.
                        </p>

                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>✓</span>
                                <div className={styles.statInfo}>
                                    <span className={styles.statValue}>BCA</span>
                                    <span className={styles.statLabel}>Student @ SB College</span>
                                </div>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>✓</span>
                                <div className={styles.statInfo}>
                                    <span className={styles.statValue}>PROJECTS</span>
                                    <span className={styles.statLabel}>AI-Powered Apps</span>
                                </div>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statIcon}>✓</span>
                                <div className={styles.statInfo}>
                                    <span className={styles.statValue}>AI TOOLS</span>
                                    <span className={styles.statLabel}>Modern Workflows</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.rightCol}>
                        <div className={styles.statusCard}>
                            <h3>CURRENT FOCUS</h3>
                            <ul className={styles.list}>
                                <li>Building projects and applications using modern AI tools</li>
                                <li>Mastering the MERN & backend ecosystem</li>
                                <li>Developing web solutions with a backend-first approach</li>
                                <li>Continuous learner focused on modern technologies</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
