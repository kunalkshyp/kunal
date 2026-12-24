import { useNavigate } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import ProjectCard from '../components/ui/ProjectCard';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import FolderFloat from '../components/reactbits/FolderFloat';
import { projects } from '../data/projects';

const ARCHIVE_CHIPS = [
  'SUEM / MedSim',
  'FasalMitra',
  'FireReady',
  '3D Simulation',
  'AI Advisory',
  'IoT Safety',
];

const CHIP_ROUTES = {
  'SUEM / MedSim': '/work/suem',
  FasalMitra: '/work/fasalmitra',
  FireReady: '/work/fireready',
  '3D Simulation': '/work/suem',
  'AI Advisory': '/work/fasalmitra',
  'IoT Safety': '/work/fireready',
};

export default function SelectedWork() {
  const navigate = useNavigate();
  const [featured, ...others] = projects;

  return (
    <section
      id="work"
      className="hairline-t bg-[#121210]/55 backdrop-blur-[2px] py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            label="Selected Work"
            lines={[
              'SELECTED WORK.',
              'REAL PROBLEMS.',
              'ENGINEERED SOLUTIONS.',
            ]}
            className="flex-1"
          />

          {/* Official React Bits FolderFloat interactive project index */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <span className="font-meta text-[0.6rem] text-[#9A968E]">
              Hover or tap folder &middot; {String(projects.length).padStart(2, '0')} Systems
            </span>
            <FolderFloat
              items={ARCHIVE_CHIPS}
              label="Case Studies"
              sublabel="Quick Index"
              trigger="hover"
              physics
              drift={0.55}
              folderColor="#242320"
              frontColor="#32302B"
              paperColor="#E9E7E0"
              itemColor="#F3F1EB"
              itemTextColor="#0E0E0D"
              labelColor="#F3F1EB"
              width={196}
              height={132}
              radius={6}
              spread={165}
              lift={24}
              onSelect={(selected) => {
                const label = typeof selected === 'string' ? selected : selected?.label;
                const route = CHIP_ROUTES[label];
                if (route) navigate(route);
              }}
            />
          </div>
        </div>

        <div className="mt-14 md:mt-20 space-y-16 md:space-y-24">
          {featured && (
            <AnimatedContent distance={36} duration={0.7}>
              <div className="border-b border-[#292824] pb-16 md:pb-20">
                <ProjectCard project={featured} featured />
              </div>
            </AnimatedContent>
          )}

          {others.length > 0 && (
            <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10 lg:gap-14">
              {others.map((project, idx) => (
                <AnimatedContent
                  key={project.id}
                  distance={36}
                  duration={0.7}
                  delay={idx * 0.12}
                  className={
                    idx === 0
                      ? 'md:col-span-7'
                      : 'md:col-span-5 md:mt-16 lg:mt-24'
                  }
                >
                  <ProjectCard project={project} />
                </AnimatedContent>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
