import SectionHeading from '../components/ui/SectionHeading';
import BlurText from '../components/reactbits/BlurText';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import DitherVeil from '../components/reactbits/DitherVeil';
import { profile } from '../data/profile';

const DITHER_PLATE_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
    <rect width="600" height="400" fill="#161614"/>
    <circle cx="300" cy="200" r="145" stroke="#F3F1EB" stroke-width="2" opacity="0.5"/>
    <circle cx="300" cy="200" r="95" stroke="#F3F1EB" stroke-width="3" opacity="0.8"/>
    <circle cx="300" cy="200" r="42" fill="#C65D3A"/>
    <ellipse cx="300" cy="200" rx="190" ry="62" stroke="#F3F1EB" stroke-width="2" transform="rotate(-22 300 200)" opacity="0.65"/>
    <ellipse cx="300" cy="200" rx="190" ry="62" stroke="#C65D3A" stroke-width="2" transform="rotate(28 300 200)" opacity="0.85"/>
    <line x1="60" y1="200" x2="540" y2="200" stroke="#F3F1EB" stroke-width="1" opacity="0.25"/>
    <line x1="300" y1="30" x2="300" y2="370" stroke="#F3F1EB" stroke-width="1" opacity="0.25"/>
  </svg>
`)}`;

export default function About() {
  const { about } = profile;

  return (
    <section
      id="about"
      className="hairline-t bg-[#0E0E0D]/45 backdrop-blur-[2px] py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="editorial-container">
        <SectionHeading index="01" label="About" lines={about.headline} />

        <div className="mt-12 md:mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative with BlurText + DitherVeil plate */}
          <div className="lg:col-span-7 space-y-6">
            <BlurText
              text={about.paragraphs[0]}
              animateBy="words"
              direction="top"
              delay={35}
              blur={6}
              className="text-lg md:text-[1.2rem] leading-[1.68] text-[#F3F1EB] max-w-[60ch]"
            />

            {about.paragraphs.slice(1).map((text) => (
              <p
                key={text}
                className="text-lg md:text-[1.2rem] leading-[1.68] text-[#9A968E] max-w-[60ch]"
              >
                {text}
              </p>
            ))}

            <AnimatedContent distance={24} duration={0.65} delay={0.1}>
              <blockquote className="mt-8 border-l-2 border-[#C65D3A] pl-6 py-1">
                <p className="font-editorial text-2xl md:text-[1.9rem] leading-[1.25] text-[#F3F1EB]">
                  {about.statement}
                </p>
              </blockquote>
            </AnimatedContent>

            {/* Official React Bits DitherVeil interactive texture plate */}
            <AnimatedContent distance={28} duration={0.7} delay={0.14}>
              <div className="mt-10 border border-[#292824] bg-[#161614]/80">
                <div className="flex items-center justify-between border-b border-[#292824] px-4 py-2.5">
                  <span className="font-meta text-[0.6rem] text-[#9A968E]">
                    Fig. 02 &mdash; Move pointer to reveal
                  </span>
                  <span className="font-meta text-[0.6rem] text-[#C65D3A]">
                    Dither Veil
                  </span>
                </div>
                <div className="h-56 sm:h-64 w-full overflow-hidden">
                  <DitherVeil
                    src={DITHER_PLATE_SRC}
                    fit="cover"
                    pattern="floyd"
                    pixelSize={2}
                    levels={2}
                    palette="duotone"
                    inkColor="#0E0E0D"
                    paperColor="#F3F1EB"
                    rimColor="#C65D3A"
                    rim={0.18}
                    revealRadius={170}
                    softness={0.6}
                    linger={1.1}
                    wander
                    clickBurst
                  />
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Right column: Technical metadata */}
          <AnimatedContent
            distance={28}
            duration={0.7}
            delay={0.12}
            className="lg:col-span-5"
          >
            <dl className="divide-y divide-[#292824] border-y border-[#292824]">
              {about.metadata.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-12 gap-4 py-4 md:py-5 items-baseline"
                >
                  <dt className="col-span-4 font-meta text-[0.66rem] text-[#9A968E]">
                    {item.label}
                  </dt>
                  <dd className="col-span-8 text-[0.95rem] leading-snug text-[#F3F1EB]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
