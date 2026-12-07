
'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import gsap, { ScrollTrigger } from '@/lib/gsap';

import styles from './HeroIntro.module.scss';

const HeroIntro = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
  if (!introRef.current) return;

  const ctx = gsap.context(() => {
    const intro = introRef.current!;

    gsap.set(intro, {
      y: window.innerHeight * 0.86,
      autoAlpha: 1,
    });

    gsap.to(intro, {
      y: () => -intro.offsetHeight,
      ease: 'power2.in',
     scrollTrigger: {
  id: "hero-intro",
  trigger: '#hero',
  start: 'top top',
  end: () => `+=${window.innerHeight + intro.offsetHeight}`,
  scrub: true,
  pin: true,
  anticipatePin: 1,
  invalidateOnRefresh: true,
},
    });

    ScrollTrigger.refresh();
  });

  return () => ctx.revert();
}, []);

  return (
    <div ref={wrapperRef}>
      <aside
        ref={introRef}
        className={styles.intro}
        style={{ visibility: ready ? 'visible' : 'hidden' }}
      >
       

       

        <div className={styles.description}>
       <p>With over 15 years’ experience as a freelance UX/UI Designer and Frontend Developer, I have had the privilege of collaborating with brands, agencies and multidisciplinary teams to shape robust digital products. My approach combines strong visual skills with strategy, usability and problem-solving as the cornerstones of product design. </p>
        <p>Through Ciclikmedia, my independent project, I bring together strategic vision, user-centred design and Frontend development to take each project from the initial concept through to final implementation.</p>
       <p>I am passionate about working on innovative projects that challenge conventional thinking and push the boundaries of the digital experience. Whether working independently or collaborating with agencies and product teams, I am dedicated to creating robust and scalable digital solutions that captivate, connect and work.</p>
       {/*<p>Con más de 15 años de experiencia como Diseñador UX/UI y Desarrollador Frontend freelance, he tenido el privilegio de colaborar con marcas, agencias y equipos multidisciplinares para dar forma a productos digitales sólidos. Mi enfoque combina una gran destreza visual con la estrategia, la usabilidad y la resolución de problemas como pilares fundamentales del diseño de productos. A través de Ciclikmedia, mi proyecto independiente, aúno visión estratégica, diseño centrado en el usuario y desarrollo Frontend para llevar cada proyecto desde el concepto inicial hasta su implementación final.
Me entusiasma trabajar en proyectos innovadores que rompen con el pensamiento convencional y amplían los límites de la experiencia digital. Tanto si trabajo de forma independiente como si colaboro con agencias y equipos de producto, me dedico a crear soluciones digitales solidas y escalables que cautiven, conecten y funcionen.</p>*/}
        </div>     

       
      </aside>
    </div>
  );
};

export default HeroIntro;
