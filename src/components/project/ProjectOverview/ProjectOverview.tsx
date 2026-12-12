
import styles from "./ProjectOverview.module.scss";
import ProjectChapter from "@/components/project/ProjectChapter/ProjectChapter";

interface OverviewSection {
  title: string;
  paragraphs: string[];
}

interface Props {
  overview?: string;
  client: string;
  year?: string;
  role?: string;
  services: string[];
  title?: string;
  website?: string;
  sections?: OverviewSection[];
}

export default function ProjectOverview({
  overview = "",
  client,
  services,
  title,
  website,
  sections = [],
}: Props) {
  const contentSections: OverviewSection[] = sections.length
    ? sections
    : [
        {
          title: "RESUMEN",
          paragraphs: [overview],
        },
      ];

  return (
    <section className={styles.overview}>

      <aside className={styles.sidebar}>
        <div className={styles.sidebarInner}>

          <ProjectChapter number="01" title="Overview" />

          <div className={styles.projectIntro}>
            <h2>{title || client}</h2>

            <ul className={styles.services}>
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            {website && (
              <a
                className={styles.website}
                href={website}
                target="_blank"
                rel="noopener noreferrer"
              >
                VER SITIO WEB EN VIVO
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

        </div>
      </aside>

      <div className={styles.content}>
        {contentSections.map((section) => (
          <section
            className={styles.contentSection}
            key={section.title}
          >
            <h3>{section.title}</h3>

            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

    </section>
  );
}
