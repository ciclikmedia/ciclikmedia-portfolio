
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

      <div>
        {/* 01 — OVERVIEW */}

        <ProjectSection bodyTheme="beige">
          <ProjectChapter number="01" title="Overview" />

          <ProjectOverview
            overview={project.overview}
            client={project.client}
            year={project.year}
            role={project.role}
            services={project.services}
          />
        </ProjectSection>

        {/* 02 — VISUAL EXPERIENCE */}

        <ProjectSection bodyTheme="beige">
          <div className={styles.redesign}>
            <div className={styles.redesignGrid}>

              {/* WEBSITE WALKTHROUGH */}

              <div className={styles.redesignVideo}>
                <ProjectVideo
                  src="/videos/RocaMovieB.mp4"
                />
              </div>

              {/* SECTION INTRODUCTION */}

              <div className={styles.redesignText}>
                <ProjectChapter
                  number="02"
                  title="Visual Experience"
                />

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

    {/* SECTION HEADER */}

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

    {/* MOTION EXAMPLES */}

    <div className={styles.motionGrid}>

      {/* 01 — TYPOGRAPHY */}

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

      {/* 02 — SCROLL */}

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

      {/* 03 — VISUAL DETAILS */}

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



      </div>
    </>
  );
}
