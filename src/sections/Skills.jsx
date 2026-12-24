import SectionHeading from '../components/ui/SectionHeading';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import LogoLoop from '../components/reactbits/LogoLoop';
import { skillGroups } from '../data/skills';

const TECH_LOGOS = [
  { name: 'Java', tag: 'LANG' },
  { name: 'Python', tag: 'LANG' },
  { name: 'JavaScript', tag: 'LANG' },
  { name: 'Go', tag: 'SYS' },
  { name: 'React', tag: 'UI' },
  { name: 'Tailwind CSS', tag: 'UI' },
  { name: 'Node.js', tag: 'API' },
  { name: 'FastAPI', tag: 'API' },
  { name: 'MongoDB', tag: 'DB' },
  { name: 'PostgreSQL', tag: 'DB' },
  { name: 'PyTorch', tag: 'AI/ML' },
  { name: 'Git', tag: 'TOOL' },
].map((tech) => ({
  node: (
    <span className="inline-flex items-baseline gap-2.5 border border-[#292824] bg-[#161614]/80 px-5 py-3 backdrop-blur-sm transition-colors duration-200 hover:border-[#C65D3A]">
      <span className="font-editorial text-2xl leading-none text-[#F3F1EB]">
        {tech.name}
      </span>
      <span className="font-meta text-[0.58rem] text-[#C65D3A]">
        {tech.tag}
      </span>
    </span>
  ),
  title: tech.name,
  ariaLabel: tech.name,
}));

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

        {/* Official React Bits LogoLoop marquee */}
        <AnimatedContent distance={24} duration={0.65} className="mt-12 md:mt-16">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-meta text-[0.6rem] text-[#9A968E]">
              Core Engineering Stack &mdash; Hover to pause
            </span>
            <span className="font-meta text-[0.6rem] text-[#C65D3A]">
              Logo Loop
            </span>
          </div>
          <div className="border-y border-[#292824] py-6 overflow-hidden">
            <LogoLoop
              logos={TECH_LOGOS}
              speed={60}
              direction="left"
              logoHeight={46}
              gap={28}
              pauseOnHover
              scaleOnHover
              fadeOut
              fadeOutWidth={0.1}
              draggable
              ariaLabel="Core technology stack loop"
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
