import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Education', href: '#education' },
        { name: 'Projects', href: '#projects' },
        { name: 'Interests', href: '#interests' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <a href="#home" className={styles.logo}>
                    <span className={styles.logoDot}></span>
                    AROMAL.
                </a>

                <div className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={styles.link}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className={styles.navActions}>
                    <a href="#contact" className="btn-primary">DOWNLOAD CV</a>
                    <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle Menu">
                        <span className={`${styles.bar} ${isMenuOpen ? styles.bar1 : ''}`}></span>
                        <span className={`${styles.bar} ${isMenuOpen ? styles.bar2 : ''}`}></span>
                        <span className={`${styles.bar} ${isMenuOpen ? styles.bar3 : ''}`}></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
