import { Button } from "@/components/ui/button"
import { Github, Mail, Twitter } from "lucide-react"

const socialLinks = [
  { name: "Email", icon: Mail, href: "mailto:nexsisnelson@gmail.com", color: "hover:text-red-400" },
  { name: "X", icon: Twitter, href: "https://x.com/nexsisregen?s=11", color: "hover:text-blue-400" },
  { name: "GitHub", icon: Github, href: "https://github.com/NexsisNelson", color: "hover:text-white" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="space-y-2 mb-12">
          <div className="text-sm font-mono text-primary uppercase tracking-wider">Contact</div>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Get In Touch</h2>
        </div>

        <div className="relative group">
          {/* Main glass card */}
          <div className="relative p-8 md:p-12 space-y-8 backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
            {/* Inner glass layer for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-2xl" />

            {/* Content with proper z-index */}
            <div className="relative z-10 space-y-4">
              <p className="text-lg text-white/90 leading-relaxed max-w-2xl mx-auto text-pretty">
                I'm always interested in hearing about new opportunities, whether that's a full-time role, consulting
                work, or just a chat about technology and design.
              </p>

              <p className="text-white/70">
                If you'd like to discuss a project or just say hi, I'm always down to chat.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" asChild>
                <a href="mailto:nexsisnelson@gmail.com" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Say Hello
                </a>
              </Button>

              <div className="flex items-center gap-4">
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`text-white/70 transition-colors ${link.color}`}
                      aria-label={link.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-red-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300" />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2025 Built By Nexsis Nelson 
          </p>
        </div>
      </div>
    </section>
  )
}
