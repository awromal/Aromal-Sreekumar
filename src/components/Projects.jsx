import React from 'react';
import styles from './Projects.module.css';

const Projects = () => {
    const projects = [
        {
            title: 'ThinkBoard',
            description: 'A collaborative MERN stack application developed using modern AI tools. Focused on real-time data synchronization and optimized backend architecture.',
            tags: ['AI-Assisted', 'MERN Stack', 'MongoDB', 'Backend'],
            link: null,
        },
        {
            title: 'BinWin',
            description: 'A waste management platform built with AI-powered development workflows, emphasizing rapid prototyping and robust data processing.',
            tags: ['AI-Powered', 'React', 'Backend Integration'],
            link: 'https://binwin.vercel.app/',
        },
    ];

    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.header}>
                                <h3>{project.title}</h3>
                                <div className={styles.tags}>
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <p className={styles.description}>{project.description}</p>
                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.link}
                                >
                                    View Project ↗
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
