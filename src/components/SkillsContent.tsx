import { skillCategories } from "@/lib/skills";

export function SkillsContent() {
  return (
    <div className="w-full space-y-16">
      {skillCategories.map((category) => (
        <div
          key={category.slug}
          className="border-t border-foreground/15 pt-12 first:border-t-0 first:pt-0"
        >
          <div className="flex flex-col gap-2 mb-6">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
              {category.title}
            </h2>
            <p className="text-base sm:text-lg font-normal text-foreground/75 max-w-3xl leading-relaxed">
              {category.description}
            </p>
          </div>

          <ul className="flex flex-wrap gap-2.5">
            {category.skills.map((skill) => (
              <li
                key={skill}
                className="bg-foreground/10 px-4 py-2 rounded-full font-medium text-sm sm:text-base text-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
