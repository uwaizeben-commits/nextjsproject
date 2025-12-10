import Image from "next/image";
import styles from "./about.module.css";

export default function About() {
  return (
    <main className={styles.main}>
      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <h1 className={styles.title}>About Me</h1>
          <p className={styles.description}>
            I'm a passionate full-stack developer with 5+ years of experience building modern web applications. 
            I love creating elegant solutions to complex problems and staying updated with the latest technologies.
          </p>

          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3>Experience</h3>
              <p>5+ years in web development</p>
            </div>
            <div className={styles.infoCard}>
              <h3>Projects</h3>
              <p>20+ successful projects delivered</p>
            </div>
            <div className={styles.infoCard}>
              <h3>Clients</h3>
              <p>10+ satisfied clients worldwide</p>
            </div>
          </div>

          <div className={styles.aboutDetails}>
            <h2>What I Do</h2>
            <ul className={styles.bulletList}>
              <li>Design and develop responsive web applications</li>
              <li>Build scalable backend systems</li>
              <li>Implement modern UI/UX with React and Next.js</li>
              <li>Optimize applications for performance</li>
              <li>Mentor junior developers and contribute to open-source</li>
            </ul>
          </div>
        </div>

        <div className={styles.aboutImage}>
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
            alt="About me"
            width={350}
            height={350}
            className={styles.image}
          />
        </div>
      </section>
    </main>
  );
}
