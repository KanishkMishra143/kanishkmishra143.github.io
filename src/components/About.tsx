import React from 'react';

const About = () => {
  return (
    <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-4 lg:scroll-mt-24">
      <h2 className="text-xl font-bold tracking-tight text-slate-200 sm:text-2xl mb-4">
        About Me
      </h2>
      <p className="leading-relaxed text-slate-400">
        I&apos;m a 22-year-old Electronics and Communication Engineering student working across embedded systems, backend development, and infrastructure automation. At CFEES, DRDO, I&apos;m developing FireSense, an embedded fire detection and mitigation prototype, bringing together sensors, firmware, electronics design, and cellular communication.
      </p>
      <p className="mt-4 leading-relaxed text-slate-400">
        Previously, I led a 14-member team at UpToSkills while building Python data pipelines and backend APIs. I enjoy working with Linux and open-source software, from building self-hosted infrastructure to debugging hardware and creating practical tools.
      </p>
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-slate-300">Interests & Hobbies</h3>
        <ul className="list-disc list-inside mt-2 text-slate-400">
          <li>Exploring niche related to FOSS and Linux</li>
          <li>FOSS Contribution</li>
          <li>Manga & Manhwa</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
