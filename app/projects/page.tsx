import Image from "next/image";
import Link from "next/link";
import styles from "./projects.module.css";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with payment integration and inventory management.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop",
    technologies: ["Next.js", "React", "MongoDB", "Stripe"],
    link: "#",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team features.",
    image: "https://images.unsplash.com/photo-1460925895917-adf4e9652eca?w=500&h=300&fit=crop",
    technologies: ["React", "Firebase", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 3,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for managing multiple social media accounts with real-time metrics.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    technologies: ["Next.js", "Chart.js", "Node.js"],
    link: "#",
  },
  {
    id: 4,
    title: "Weather App",
    description: "A beautiful weather application with real-time data, forecasts, and location detection.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop",
    technologies: ["React", "OpenWeather API", "CSS"],
    link: "#",
  },
  {
    id: 5,
    title: "Blog Platform",
    description: "A modern blogging platform with markdown support, comments, and SEO optimization.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&h=300&fit=crop",
    technologies: ["Next.js", "MDX", "PostgreSQL"],
    link: "#",
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "A responsive portfolio website showcasing projects and skills with smooth animations.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
    technologies: ["Next.js", "CSS Modules", "Framer Motion"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <main className={styles.main}>
      <section className={styles.projectsSection}>
        <h1 className={styles.title}>My Projects</h1>
        <p className={styles.subtitle}>
          Here are some of my recent projects that I'm proud of
        </p>

        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.imageContainer}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={250}
                  className={styles.projectImage}
                />
              </div>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.technologies}>
                  {project.technologies.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <Link href={project.link} className={styles.projectLink}>
                  View Project →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
