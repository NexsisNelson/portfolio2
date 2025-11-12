"use client"

import { useEffect, useState } from "react"

const technicalSkills = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "GoLang",
  "Dart",
  "Rust",
  "Solidity",
  "Flutter", // replaced Ether.js with Flutter
  "Tailwind CSS",
  "Git",
]

const codeSnippets = [
  `const developer = {
  name: "John Doe",
  skills: ["React", "TypeScript"],
  passion: "Building amazing UIs"
}`,
  `function createMagic() {
  const ideas = generateIdeas();
  return ideas.map(idea => 
    implement(idea)
  );
}`,
  `// Building the future, one line at a time
export const Portfolio = () => {
  return <div>Welcome to my world</div>
}`,
  `const skills = await Promise.all([
  learnReact(),
  masterTypeScript(), 
  buildAwesomeApps()
]);`,
]

export function SkillsSection() {
  const [currentCode, setCurrentCode] = useState("")
  const [currentSnippet, setCurrentSnippet] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const snippet = codeSnippets[currentSnippet]

    if (charIndex < snippet.length) {
      const timer = setTimeout(() => {
        setCurrentCode(snippet.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, 50)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length)
        setCharIndex(0)
        setCurrentCode("")
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [charIndex, currentSnippet])

  const highlightSyntax = (line: string, char: string, index: number) => {
    // Keywords highlighting
    const keywords = ["const", "function", "return", "export", "await", "Promise"]
    const isKeyword = keywords.some((keyword) => {
      const wordStart = line.lastIndexOf(" ", index) + 1
      const wordEnd = line.indexOf(" ", index)
      const word = line.slice(wordStart, wordEnd === -1 ? line.length : wordEnd)
      return word === keyword && index >= wordStart && index < (wordEnd === -1 ? line.length : wordEnd)
    })

    if (isKeyword) return "text-purple-400"
    if (char === "{" || char === "}") return "text-yellow-400"
    if (char === '"' || char === "'" || char === "`") return "text-green-400"
    return "text-slate-300"
  }

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 opacity-100 animate-in fade-in slide-in-from-bottom-4 duration-600">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            A comprehensive toolkit built through years of passionate development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start lg:items-center">
          <div className="space-y-6 sm:space-y-8 opacity-100 animate-in fade-in slide-in-from-left-4 duration-800">
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 sm:mb-8">Technical Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {technicalSkills.map((skill, index) => (
                <div
                  key={skill}
                  className="group relative opacity-100 animate-in fade-in zoom-in transition-transform duration-500 hover:scale-105"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-xl blur-xl group-hover:blur-lg transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-xl backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all duration-300" />

                  <div className="relative px-3 sm:px-4 py-2 sm:py-3 text-center">
                    <span className="text-white font-medium text-xs sm:text-sm group-hover:text-blue-300 transition-colors duration-300">
                      {skill}
                    </span>
                  </div>

                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-red-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full opacity-100 animate-in fade-in slide-in-from-right-4 duration-800">
            <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden shadow-2xl w-full">
              <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-slate-800 border-b border-slate-700">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-slate-400 text-xs sm:text-sm font-mono">portfolio.tsx</span>
                <div className="w-8 sm:w-16" />
              </div>

              <div className="p-3 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
                <div className="flex min-w-max">
                  <div className="text-slate-500 select-none mr-3 sm:mr-4 text-right flex-shrink-0">
                    {currentCode.split("\n").map((_, i) => (
                      <div key={i} className="leading-6">
                        {i + 1}
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 min-w-0">
                    <pre className="text-slate-300 whitespace-pre-wrap">
                      <code>
                        {currentCode.split("\n").map((line, i) => (
                          <div key={i} className="min-h-[1.5rem] leading-6">
                            {line.split("").map((char, j) => (
                              <span key={j} className={highlightSyntax(line, char, j)}>
                                {char}
                              </span>
                            ))}
                          </div>
                        ))}
                        <span className="animate-pulse text-white">|</span>
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden sm:block absolute -top-4 -right-4 w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full animate-bounce opacity-60" />
            <div className="hidden sm:block absolute -bottom-4 -left-4 w-4 h-4 sm:w-6 sm:h-6 bg-purple-500 rounded-full animate-pulse opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
