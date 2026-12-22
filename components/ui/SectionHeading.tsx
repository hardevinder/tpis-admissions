import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", id }: Props) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`reveal max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "eyebrow-light" : ""} ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-4 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/75" : "text-muted"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
