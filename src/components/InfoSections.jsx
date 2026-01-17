import React from 'react';
import styles from './InfoSections.module.css';

const InfoSections = () => {
    return (
        <>
            {/* Education Section */}
            <section id="education" className={styles.education}>
                <div className="container">
                    <h2 className="section-title">Education</h2>
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h3>Bachelor of Computer Applications (BCA)</h3>
                            <span className={styles.tag}>Undergraduate</span>
                        </div>
                        <p className={styles.institution}>SB College</p>
                        <p className={styles.desc}>
                            Focusing on computer science fundamentals, programming, and software development methodologies.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interests Section */}
            <section id="interests" className={styles.interests}>
                <div className="container">
                    <h2 className="section-title">Interests</h2>
                    <div className={styles.interestGrid}>
                        <div className={styles.interestItem}>
                            <h4>Backend Development</h4>
                            <p>Primary focus on server-side logic and scalability.</p>
                        </div>
                        <div className={styles.interestItem}>
                            <h4>AI-Driven Projects</h4>
                            <p>Building advanced applications using modern AI tools and automated workflows.</p>
                        </div>

                        <div className={styles.interestItem}>
                            <h4>Full-Stack Development</h4>
                            <p>Maintaining a holistic view of web solution delivery.</p>
                        </div>
                        <div className={styles.interestItem}>
                            <h4>AI-Assisted Development</h4>
                            <p>Building projects and applications using modern AI tools.</p>
                        </div>
                        <div className={styles.interestItem}>
                            <h4>Modern Web Tech</h4>
                            <p>Staying updated with the latest industry standards.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section id="vision" className={styles.vision}>
                <div className="container">
                    <div className={styles.visionBox}>
                        <h2 className="section-title">Vision & Goals</h2>
                        <p>
                            My professional vision is to redefine backend efficiency by <strong>building high-performance applications through the power of AI tools</strong>.
                            I am dedicated to mastering system design while pushing the boundaries of what is possible with AI-assisted development.
                        </p>
                        <p>
                            By leveraging <strong>modern AI tools</strong> to build advanced projects and applications, I aim to deliver scalable, secure, and highly optimized backend infrastructure for the next generation of web solutions.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default InfoSections;
