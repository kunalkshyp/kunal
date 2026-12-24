import SectionHeading from '../components/ui/SectionHeading';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import FlexCarousel from '../components/reactbits/FlexCarousel';
import { skillGroups } from '../data/skills';

const makeSkillPlate = (code, title, subtitle) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 520" fill="none">
      <rect width="420" height="520" fill="#161614"/>
      <rect x="20" y="20" width="380" height="480" stroke="#292824" stroke-width="2"/>
      <text x="44" y="68" fill="#C65D3A" font-family="monospace" font-size="16" letter-spacing="3">${code}</text>
      <circle cx="210" cy="240" r="92" stroke="#F3F1EB" stroke-width="1" opacity="0.16"/>
      <circle cx="210" cy="240" r="46" stroke="#C65D3A" stroke-width="1.5" opacity="0.6"/>
      <text x="210" y="250" text-anchor="middle" fill="#F3F1EB" font-family="Georgia, serif" font-size="44">${title}</text>
      <line x1="44" y1="432" x2="376" y2="432" stroke="#292824" stroke-width="1.5"/>
      <text x="44" y="468" fill="#9A968E" font-family="monospace" font-size="13" letter-spacing="2">${subtitle}</text>
    </svg>
  `)}`;

const CAROUSEL_ITEMS = [
  { src: makeSkillPlate('01', 'React', 'FRONTEND UI'), title: 'React' },
  { src: makeSkillPlate('02', 'FastAPI', 'BACKEND API'), title: 'FastAPI' },
  { src: makeSkillPlate('03', 'Three.js', '3D & WEBGL'), title: 'Three.js' },
  { src: makeSkillPlate('04', 'PyTorch', 'AI / ML'), title: 'PyTorch' },
  { src: makeSkillPlate('05', 'Go', 'SYSTEMS'), title: 'Go' },
  { src: makeSkillPlate('06', 'PostgreSQL', 'RELATIONAL DB'), title: 'PostgreSQL' },
  { src: makeSkillPlate('07', 'MongoDB', 'DOCUMENT DB'), title: 'MongoDB' },
  { src: makeSkillPlate('08', 'Python', 'AUTOMATION'), title: 'Python' },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="hairline-t bg-[#0E0E0D]/45 backdrop-blur-[2px] py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="editorial-container">
        <SectionHeading
          index="03"
          label="Technical Skills"
          lines={['TOOLS ARE ONLY', 'AS GOOD AS', 'WHAT YOU BUILD.']}
        />

        {/* Official React Bits FlexCarousel */}
        <AnimatedContent distance={24} duration={0.65} className="mt-12 md:mt-16">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-meta text-[0.6rem] text-[#9A968E]">
              Drag to inspect core stack
            </span>
            <span className="font-meta text-[0.6rem] text-[#C65D3A]">
              Flex Carousel
            </span>
          </div>
          <div className="h-[19rem] sm:h-[22rem] w-full border border-[#292824] bg-[#121210] overflow-hidden">
            <FlexCarousel
              items={CAROUSEL_ITEMS}
              preset="liquid"
              intro="fade"
              cardHeight={0.74}
              gap={16}
              radius={0}
              fit="portrait"
              captureWheel={false}
              focusOnClick={false}
              captions={false}
            />
          </div>
        </AnimatedContent>

        <div className="mt-14 md:mt-20 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <AnimatedContent
              key={group.category}
              distance={24}
              duration={0.6}
              delay={idx * 0.06}
            >
              <div className="flex h-full flex-col border-t border-[#F3F1EB]/75 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-meta text-[0.7rem] text-[#F3F1EB]">
                    {group.category}
                  </h3>
                  <span className="font-meta text-[0.6rem] text-[#C65D3A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-6 flex flex-col divide-y divide-[#292824]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group flex items-center justify-between py-3 transition-colors"
                    >
                      <span className="text-[1.05rem] text-[#F3F1EB]/90 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#C65D3A]">
                        {item}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#292824] transition-colors group-hover:bg-[#C65D3A]"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
