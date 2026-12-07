'use client';

import { useRef } from 'react';

import styles from "./Hero.module.scss";
import HeroTitle from "./HeroTitle";
import DynamicHeadline from "./DynamicHeadline";
import HeroDescription from "./HeroDescription";
import HeroIntro from "./HeroIntro/HeroIntro";

const SHOW_HERO_INTRO = true;
export default function Hero() {
  const heroRef =
    useRef<HTMLElement>(null);

  return (
    <section
      id="hero"
      ref={heroRef}
      className={styles.hero}
      data-cursor="hero"
      data-cursor-label="Discover"
    >
      {/* <Navbar /> */}

      <div className="site-container">
  <div className={styles.content}>
    <div className={styles.mainContent}>
      <HeroTitle />

      <div className={styles.headline}>
        <DynamicHeadline />
      </div>

      <div className={styles.description}>
        <HeroDescription />
      </div>
    </div>

    {SHOW_HERO_INTRO && (
      <div className={styles.intro}>
        <HeroIntro />
      </div>
    )}
  </div>
</div>

      {/* <HeroSymbol /> */}
    </section>
  );
}