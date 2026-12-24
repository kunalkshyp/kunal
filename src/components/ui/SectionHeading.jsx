import DecryptedText from '../reactbits/DecryptedText';

export default function SectionHeading({
  index,
  label,
  lines = [],
  className = '',
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4 border-b border-[#292824] pb-4">
        <span className="font-meta text-[#C65D3A]">{index}</span>
        <span className="h-px w-8 bg-[#292824]" aria-hidden="true" />
        <DecryptedText
          text={label}
          animateOn="view"
          speed={42}
          maxIterations={8}
          sequential
          className="font-meta text-[#9A968E]"
          encryptedClassName="font-meta text-[#C65D3A]/75"
        />
      </div>

      <h2 className="display-section mt-8 md:mt-10 text-[#F3F1EB]">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
    </div>
  );
}
