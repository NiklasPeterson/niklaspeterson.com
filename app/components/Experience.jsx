import ExperienceShelf from "./ExperienceShelf";
import FadeIn from "./FadeIn";

export default function Experience() {
  return (
    <section
      aria-label="Work experience"
      id="experience"
      className="mx-auto mt-6 w-full max-w-216 md:mt-12"
    >
      <FadeIn>
        <ExperienceShelf />
      </FadeIn>
    </section>
  );
}
