type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export default function SectionTitle({ eyebrow, title, subtitle, center }: SectionTitleProps) {
  return (
    <div className={center ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-widest text-brand uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-ink-soft leading-relaxed">{subtitle}</p>}
    </div>
  );
}
