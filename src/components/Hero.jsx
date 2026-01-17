import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section id="home" className={`${styles.hero} bg-image-overlay`}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.topLabel}>HELLO</div>
                    <h1 className={styles.mainTitle}>
                        I'M A <span className={styles.outlineText}>BACKEND</span> <br />
                        DEVELOPER
                    </h1>
                    <p className={styles.tagline}>
                        Building high-performance projects and applications by leveraging modern AI tools and robust backend architectures.
                    </p>
                    <div className={styles.cta}>
                        <a href="#projects" className="btn-primary">VIEW MY WORK</a>
                        <div className={styles.scrollDown}>
                            <span className={styles.mouse}>
                                <span className={styles.wheel}></span>
                            </span>
                            <span className={styles.scrollText}>SCROLL DOWN</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
