import SectionHeading from '../components/ui/SectionHeading';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { journeyItems } from '../data/journey';

export default function Journey() {
  return (
    <section
      id="journey"
      className="hairline-t bg-[#121210]/55 backdrop-blur-[2px] py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="editorial-container">
        <SectionHeading
          index="04"
          label="Journey"
          lines={['THE JOURNEY', 'IS STILL IN PROGRESS.']}
        />

        <div className="mt-14 md:mt-20 relative border-l border-[#292824] pl-6 md:pl-12 space-y-12 md:space-y-16">
          {journeyItems.map((item, idx) => (
            <AnimatedContent
              key={item.id}
              distance={26}
              duration={0.65}
              delay={idx * 0.08}
            >
              <article className="relative grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] md:-left-[53px] top-1.5 h-2.5 w-2.5 border border-[#C65D3A] bg-[#0E0E0D]"
                />

                <div className="lg:col-span-3 flex flex-col gap-1">
                  <span className="font-meta text-[0.68rem] text-[#C65D3A]">
                    {item.period}
                  </span>
                  <span className="font-meta text-[0.62rem] text-[#9A968E]">
                    {item.label}
                  </span>
                </div>

                <div className="lg:col-span-9 border-b border-[#292824] pb-10">
                  <h3 className="font-editorial text-3xl md:text-4xl leading-[1.08] text-[#F3F1EB]">
                    {item.title}
                  </h3>
                  <p className="font-meta mt-2 text-[0.66rem] text-[#9A968E]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-[#9A968E]">
                    {item.description}
                  </p>
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
