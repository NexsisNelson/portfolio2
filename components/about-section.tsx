import { Badge } from "@/components/ui/badge"

const skills = ["TypeScript", "React", "Next.js", "Node.js", "Python", "GoLang", "Dart", "Docker"]

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-start">
          <div className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <div className="text-xs sm:text-sm font-mono text-primary uppercase tracking-wider">About</div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance text-white">
                Crafting Digital Experiences
              </h2>
            </div>

            <div className="space-y-3 sm:space-y-4 text-white/80 leading-relaxed text-sm sm:text-base">
              <p>
                I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering. My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
              </p>

              <p>
                Currently, I'm a Senior Full-Stack Engineer at{" "}
                <span className="text-primary font-medium">Nexsosphere Technologies</span>, specializing in accessibility. I contribute
                to the creation and maintenance of UI components that power our platform, ensuring our products meet web
                accessibility standards and best practices to deliver an inclusive user experience.
              </p>

              <p>
                In the past, I've had the opportunity to develop software across a variety of settings — from{" "}
                <span className="text-white font-medium">advertising agencies</span> and{" "}
                <span className="text-white font-medium">large corporations</span> to{" "}
                <span className="text-white font-medium">start-ups</span> and{" "}
                <span className="text-white font-medium">small digital product studios</span>.
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white">Technologies I work with</h3>
              <div className="flex flex-wrap gap-1 sm:gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-xs sm:text-sm bg-white/10 text-white border-white/20 hover:bg-white/20"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm text-white/60">
                In my spare time, I'm usually climbing, reading, hanging out with my partner and two cats, or running
                around the city searching for the perfect coffee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
