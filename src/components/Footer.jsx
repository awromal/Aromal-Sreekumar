import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.info}>
                        <p className={styles.name}>Aromal Sreekumar</p>
                        <p className={styles.copy}>&copy; {new Date().getFullYear()} All rights reserved.</p>
                    </div>
                    <div className={styles.bottom}>
                        <p className={styles.professional}>BCA Student | Backend Developer</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
