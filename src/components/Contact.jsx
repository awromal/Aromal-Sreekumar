import React from 'react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <div className={styles.layout}>
                    <div className={styles.info}>
                        <h2 className="section-title">LET'S CONNECT</h2>
                        <p className={styles.subtitle}>
                            Building the next generation of backend infrastructure and AI-powered applications.
                            Reach out for collaborations or opportunities.
                        </p>

                        <div className={styles.contactDetails}>
                            <div className={styles.item}>
                                <span className={styles.label}>EMAIL</span>
                                <a href="mailto:aromalsreekumar2006@gmail.com" className={styles.value}>aromalsreekumar2006@gmail.com</a>
                            </div>
                        </div>
                    </div>

                    <div className={styles.socials}>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                            <span className={styles.socialName}>LINKEDIN</span>
                            <span className={styles.arrow}>↗</span>
                        </a>
                        <a href="https://github.com/awromal" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                            <span className={styles.socialName}>GITHUB</span>
                            <span className={styles.arrow}>↗</span>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
                            <span className={styles.socialName}>INSTAGRAM</span>
                            <span className={styles.arrow}>↗</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
