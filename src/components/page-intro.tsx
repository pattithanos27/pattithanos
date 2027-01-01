type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  titleFirst?: boolean;
  titleClassName?: string;
  eyebrowClassName?: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  titleFirst = false,
  titleClassName,
  eyebrowClassName,
}: PageIntroProps) {
  return (
    <section className="page-intro">
      {titleFirst ? (
        <>
          <h1 className={titleClassName}>{title}</h1>
          <p className={`eyebrow${eyebrowClassName ? ` ${eyebrowClassName}` : ""}`}>
            {eyebrow}
          </p>
        </>
      ) : (
        <>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </>
      )}
      <p className="page-intro-copy">{description}</p>
    </section>
  );
}
