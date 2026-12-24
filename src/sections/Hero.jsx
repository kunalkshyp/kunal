import { lazy, Suspense } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import SceneFallback from '../components/three/SceneFallback';
import SplitText from '../components/reactbits/SplitText';
import Magnet from '../components/reactbits/Magnet';
import ShinyText from '../components/reactbits/ShinyText';
import TextType from '../components/reactbits/TextType';
import { profile } from '../data/profile';

const SceneCanvas = lazy(() => import('../components/three/SceneCanvas'));

export default function Hero() {
  const scrollToWork = (event) => {
    event.preventDefault();
    const target = document.getElementById('work');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-transparent">
      <div className="editorial-container relative z-10 flex min-h-screen flex-col justify-between pt-24 pb-10 md:pt-28 md:pb-12">
        {/* Top editorial metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <ShinyText
            text={profile.identity}
            color="#B8B4AC"
            shineColor="#F3F1EB"
            speed={4.5}
            shineWidth={35}
            className="font-meta text-[0.66rem]"
          />
          <span className="inline-flex items-center gap-2 font-meta text-[0.66rem] text-[#F3F1EB]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#C65D3A]"
            />
            {profile.location} &middot; {profile.education.degree}
          </span>
        </div>

        {/* Main asymmetric hero composition */}
        <div className="my-auto grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-8">
          {/* Left: Typography, Intro & Magnetic CTAs */}
          <div className="lg:col-span-7 xl:col-span-8">
            <h1
              className="display-hero text-[#F3F1EB]"
              aria-label="Engineering ideas into reality."
            >
              <SplitText
                tag="span"
                text="ENGINEERING"
                className="block"
                splitType="chars"
                effect="rise"
                trigger="load"
                mask
                delay={22}
                duration={0.85}
                textAlign="left"
                from={{ opacity: 0, y: 48 }}
                to={{ opacity: 1, y: 0 }}
              />
              <SplitText
                tag="span"
                text="IDEAS INTO"
                className="block"
                splitType="chars"
                effect="rise"
                trigger="load"
                mask
                delay={28}
                duration={0.85}
                textAlign="left"
                from={{ opacity: 0, y: 48 }}
                to={{ opacity: 1, y: 0 }}
              />
              <span className="block">
                <SplitText
                  tag="span"
                  text="REALITY"
                  className="inline-block"
                  splitType="chars"
                  effect="rise"
                  trigger="load"
                  mask
                  delay={32}
                  duration={0.85}
                  textAlign="left"
                  from={{ opacity: 0, y: 48 }}
                  to={{ opacity: 1, y: 0 }}
                />
                <span className="text-[#C65D3A]">.</span>
              </span>
            </h1>

            <div className="mt-5 min-h-[1.75rem]">
              <TextType
                as="p"
                text={[
                  'Software Engineer',
                  'Full-Stack Builder',
                  'AI & ML Undergraduate',
                  'Problem Solver',
                ]}
                prefix="// "
                prefixColor="#C65D3A"
                typingSpeed={65}
                deletingSpeed={35}
                pauseDuration={2100}
                showCursor
                cursorStyle="bar"
                cursorColor="#C65D3A"
                loop
                className="font-meta text-[0.78rem] md:text-[0.84rem] text-[#F3F1EB]/90"
              />
            </div>

            <p className="lead-copy mt-5 max-w-xl text-[#D0CCC3]">
              {profile.heroIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnet padding={44} magnetStrength={4} maxOffset={12}>
                <a
                  href="#work"
                  onClick={scrollToWork}
                  className="inline-flex items-center gap-2 border border-[#F3F1EB] bg-[#F3F1EB] px-6 py-3.5 font-meta text-[0.7rem] text-[#0E0E0D] transition-colors duration-200 hover:border-[#C65D3A] hover:bg-[#C65D3A] hover:text-[#F3F1EB]"
                >
                  Explore My Work
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Magnet>

              <Magnet padding={44} magnetStrength={4} maxOffset={10}>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#0E0E0D]/55 px-6 py-3.5 font-meta text-[0.7rem] text-[#F3F1EB] backdrop-blur-md transition-colors duration-200 hover:border-[#F3F1EB]"
                >
                  Download Resume
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Magnet>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#C8C4BC] transition-colors hover:text-[#F3F1EB]"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-meta text-[0.68rem] text-[#C8C4BC] transition-colors hover:text-[#F3F1EB]"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Lazy-loaded R3F Metallic Sculpture */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="relative flex aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] w-full flex-col justify-between border border-white/15 bg-[#0E0E0D]/55 p-5 backdrop-blur-md">
              <div className="relative z-10 flex items-center justify-between pointer-events-none">
                <span className="font-meta text-[0.6rem] text-[#B8B4AC]">
                  Fig. 01
                </span>
                <span className="font-meta text-[0.6rem] text-[#B8B4AC]">
                  Interactive 3D
                </span>
              </div>

              <div className="relative my-2 flex-1 min-h-0 w-full">
                <Suspense
                  fallback={
                    <SceneFallback label="Loading 3D metallic sculpture" />
                  }
                >
                  <SceneCanvas />
                </Suspense>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 pointer-events-none">
                <span className="font-meta text-[0.6rem] text-[#B8B4AC]">
                  Brushed Titanium &middot; WebGL
                </span>
                <span className="font-meta text-[0.6rem] text-[#C65D3A]">
                  01
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom availability & scroll metadata */}
        <div className="flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {profile.availability.map((item) => (
              <span key={item} className="font-meta text-[0.64rem] text-[#C8C4BC]">
                {item}
              </span>
            ))}
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-meta text-[0.64rem] text-[#F3F1EB] transition-colors hover:text-[#C65D3A]"
          >
            Scroll to explore
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
