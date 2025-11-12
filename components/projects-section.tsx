import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "FutureTech Platform",
    description:
      "Next-generation digital innovation platform with cutting-edge technology that transforms possibilities into reality. Features modern 3D elements and immersive user experiences.",
    technologies: ["Next.js", "Three.js", "TypeScript", "Framer Motion"],
    image: "/futuretech-landing.png",
    github: "#",
    live: "#",
  },
  {
    title: "NexDentify Identity",
    description:
      "Revolutionary digital identity platform with blockchain-powered verification. Build trust, maintain privacy, and control your reputation in the decentralized world.",
    technologies: ["React", "Blockchain", "Web3", "Node.js"],
    image: "/nexdentify-landing.png",
    github: "#",
    live: "#",
  },
  {
    title: "NexsoQurity Security",
    description:
      "AI-powered digital asset protection with quantum-resistant encryption. Next-generation wallet security that adapts to emerging threats and provides unparalleled protection.",
    technologies: ["Vue.js", "AI/ML", "Quantum Crypto", "Python"],
    image: "/nexsoqurity-landing.png",
    github: "#",
    live: "#",
  },
  {
    title: "BORCELLE VR Real Estate",
    description:
      "Immersive virtual reality platform for real estate showcasing. Experience properties virtually with 500+ VR properties, 50k+ virtual tours, and 98% satisfaction rate from users.",
    technologies: ["React", "WebXR", "Three.js", "VR/AR", "Node.js"],
    image: "/borcelle-vr-landing.png",
    github: "#",
    live: "#",
  },
  {
    title: "LINQ USDC to FIAT",
    description:
      "Fast and secure cryptocurrency off-ramp platform enabling quick USDC to FIAT transfers. Experience seamless, hassle-free transactions with wallet integration and real-time conversion rates.",
    technologies: ["React", "Web3", "Stripe", "TypeScript", "Node.js"],
    image: "/linq-usdc-fiat.png",
    github: "#",
    live: "#",
  },
  {
    title: "Polygon For Dummies",
    description:
      "Educational learning platform for Polygon blockchain technology. Making blockchain development accessible and fun through interactive tutorials, guides, and real-world examples designed for beginners.",
    technologies: ["React", "Polygon", "Web3", "TypeScript", "Next.js"],
    image: "/polygon-for-dummies.jpg",
    github: "#",
    live: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-2 mb-8 sm:mb-12">
          <div className="text-xs sm:text-sm font-mono text-primary uppercase tracking-wider">Projects</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance text-white">Things I've Built</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl backdrop-blur-md bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/20 hover:border-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/20 opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10" />

              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-red-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="aspect-video bg-black/20 backdrop-blur-sm">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>

                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} className="text-xs bg-white/10 text-white border-white/20 hover:bg-white/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20 text-xs sm:text-sm"
                      asChild
                    >
                      <a href={project.github} className="flex items-center gap-1 sm:gap-2">
                        <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="bg-white/20 text-white hover:bg-white/30 border-white/20 text-xs sm:text-sm"
                      asChild
                    >
                      <a href={project.live} className="flex items-center gap-1 sm:gap-2">
                        <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                        Live Demo
                      </a>
                    </Button>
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
