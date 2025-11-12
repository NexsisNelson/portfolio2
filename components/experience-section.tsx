import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "2024 — Present",
    title: "Senior Frontend Engineer, Accessibility",
    company: "Nexsosphere Technologies",
    description:
      "Build and maintain critical components used to construct TechCorp's frontend, across the whole product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.",
    technologies: ["JavaScript", "TypeScript", "React", "Storybook"],
  },
  {
    period: "2022 — 2024",
    title: "Frontend Developer",
    company: "Kaizen Labs",
    description:
      "Developed and shipped highly interactive web applications for millions of users. Collaborated with designers and backend engineers to deliver pixel-perfect, performant user experiences.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    period: "2020 — 2022",
    title: "Full Stack Developer",
    company: "AltFlames",
    description:
      "Built custom web applications and e-commerce solutions for various clients. Worked across the entire stack from database design to frontend implementation.",
    technologies: ["Node.js", "PostgreSQL", "React", "AWS"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-2 mb-8 sm:mb-12">
          <div className="text-xs sm:text-sm font-mono text-primary uppercase tracking-wider">Experience</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance text-white">Where I've Worked</h2>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl hover:from-white/10 hover:to-white/15 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-500/20 via-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

              <div className="relative p-4 sm:p-6 z-10">
                <div className="grid md:grid-cols-4 gap-3 sm:gap-4">
                  <div className="text-xs sm:text-sm text-white/60 font-mono order-2 md:order-1">{exp.period}</div>

                  <div className="md:col-span-3 space-y-3 sm:space-y-4 order-1 md:order-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-white">{exp.title}</h3>
                      <p className="text-primary font-medium text-sm sm:text-base">{exp.company}</p>
                    </div>

                    <p className="text-white/80 leading-relaxed text-sm sm:text-base">{exp.description}</p>

                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs backdrop-blur-sm bg-white/5 border-white/20 text-white hover:bg-white/10"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
