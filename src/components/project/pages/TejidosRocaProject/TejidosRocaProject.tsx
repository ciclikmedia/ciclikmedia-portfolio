
"use client";

import ProjectSection from "@/components/project/ProjectSection/ProjectSection";
import ProjectOverview from "@/components/project/ProjectOverview/ProjectOverview";
import ProjectChapter from "@/components/project/ProjectChapter/ProjectChapter";
import ProjectText from "@/components/project/ProjectText/ProjectText";
import ProjectVideo from "@/components/project/ProjectVideo/ProjectVideo";

import BodyThemeObserver from "@/components/project/BodyThemeObserver/BodyThemeObserver";
import styles from "./TejidosRocaProject.module.scss";
import caseStudyStyles from "@/components/project/ProjectCaseStudy/ProjectCaseStudy.module.scss";

import { Project } from "@/types/project";

interface Props {
  project: Project;
}

export default function TejidosRocaProject({ project }: Props) {
  return (
    <>
      <BodyThemeObserver />

      {/* 01 — OVERVIEW */}

      <ProjectSection bodyTheme="beige">
        <ProjectOverview
          client={project.client}
          title="Tejidos Roca: una experiencia digital que conecta diseño, tecnología y movimiento."
          services={project.services}
          sections={[
            {
              title: "RESUMEN",
              paragraphs: [
                "Tejidos Roca presenta una nueva experiencia digital concebida para trasladar la identidad de la marca al entorno online. Un proyecto centrado en el diseño visual, el desarrollo frontend y la creación de una navegación dinámica.",
                "La propuesta combina una dirección visual cuidada con una experiencia interactiva que permite explorar el contenido de una forma más expresiva y contemporánea.",
              ],
            },
            {
              title: "ENFOQUE",
              paragraphs: [
                "El proyecto parte de una composición visual donde la tipografía, el contenido y las imágenes construyen una identidad digital reconocible. La experiencia busca equilibrar presentación de marca, claridad y exploración.",
                "El desarrollo se plantea a medida, prestando especial atención a la estructura de los contenidos, la adaptación responsive y el comportamiento de los elementos durante la navegación.",
              ],
            },
            {
              title: "EXPERIENCIA VISUAL",
              paragraphs: [
                "La experiencia se construye mediante composiciones visuales, transiciones fluidas y una navegación diseñada para dar protagonismo al universo de Tejidos Roca.",
                "El desarrollo frontend permite trasladar la dirección visual a una interfaz consistente, cuidando los detalles de interacción y la continuidad entre secciones.",
              ],
            },
            {
              title: "MOTION & INTERACTIONS",
              paragraphs: [
                "El movimiento forma parte del lenguaje visual del proyecto. La tipografía animada, las transiciones vinculadas al scroll y los detalles interactivos aportan ritmo y personalidad a la experiencia.",
                "Las animaciones se integran en la navegación para acompañar al usuario, reforzar la presentación del contenido y crear una experiencia digital más dinámica.",
              ],
            },
          ]}
        />
      </ProjectSection>

      {/* 02 — VISUAL EXPERIENCE */}

      <ProjectSection bodyTheme="beige">
        <div className={styles.redesign}>
          <div className={styles.redesignGrid}>
            <div className={styles.redesignVideo}>
              <ProjectVideo src="/videos/RocaMovieB.mp4" />
            </div>

            <div className={styles.redesignText}>
              <ProjectChapter number="02" title="Visual Experience" />

              <ProjectText>
                <p>
                  A digital experience brought to life through
                  custom front-end development, fluid interactions
                  and carefully crafted animations.
                </p>
              </ProjectText>
            </div>
          </div>
        </div>
      </ProjectSection>

      {/* 03 — MOTION & INTERACTIONS */}

      <ProjectSection bodyTheme="beige">
        <div className={styles.motion}>
          <div className={styles.motionHeader}>
            <div className={styles.motionIntro}>
              <ProjectChapter
                number="03"
                title="Motion & Interactions"
              />
            </div>

            <div className={styles.motionHeading}>
              <h2>
                Bringing
                <br />
                movement to life.
              </h2>

              <p>
                A dynamic digital experience shaped through
                custom front-end development, expressive
                typography and carefully crafted animations.
                Motion adds rhythm, depth and character to
                the visual experience.
              </p>
            </div>
          </div>

          <div className={styles.motionGrid}>
            <article className={styles.motionItem}>
              <div className={styles.motionMedia}>
                <ProjectVideo src="/videos/roca-motion-typography.mp4" />
              </div>

              <div className={styles.motionContent}>
                <span className={styles.motionIndex}>
                  01 / TYPOGRAPHY
                </span>

                <h3>Typography in Motion</h3>

                <p>
                  Animated typography and carefully timed text
                  reveals create rhythm and guide the user's
                  attention throughout the experience.
                </p>
              </div>
            </article>

            <article className={styles.motionItem}>
              <div className={styles.motionMedia}>
                <ProjectVideo src="/videos/roca-motion-scroll.mp4" />
              </div>

              <div className={styles.motionContent}>
                <span className={styles.motionIndex}>
                  02 / SCROLL
                </span>

                <h3>Scroll-driven Experience</h3>

                <p>
                  Elements reveal, transform and interact with
                  the scrolling experience, creating a more
                  dynamic way to explore the content.
                </p>
              </div>
            </article>

            <article className={styles.motionItem}>
              <div className={styles.motionMedia}>
                <ProjectVideo src="/videos/roca-motion-details.mp4" />
              </div>

              <div className={styles.motionContent}>
                <span className={styles.motionIndex}>
                  03 / DETAILS
                </span>

                <h3>Visual Interactions</h3>

                <p>
                  Circular compositions, image transitions and
                  subtle visual movements reinforce the
                  character of the brand.
                </p>
              </div>
            </article>
          </div>
        </div>
      </ProjectSection>
    </>
  );
}
