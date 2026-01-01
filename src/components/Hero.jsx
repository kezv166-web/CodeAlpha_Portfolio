/**
 * Hero Component
 * Landing section with name, headline, value proposition, and CTA buttons
 */
export default function Hero() {
    // Smooth scroll to projects section
    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-background-dark dark:to-blue-950 opacity-50"></div>

            {/* Floating orbs animation */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in">
                {/* Name */}
                <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary-light to-blue-600 dark:from-primary-dark dark:to-blue-400 bg-clip-text text-transparent animate-slide-down">
                    Harshal Sharda
                </h1>

                {/* Headline */}
                <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-text-light dark:text-text-dark animate-slide-up">
                    Frontend & AI/ML Intern
                </h2>

                {/* Value Proposition */}
                <p className="text-lg md:text-xl text-muted-light dark:text-muted-dark mb-10 max-w-2xl mx-auto animate-fade-in-delay">
                    Building real projects and learning fast. I understand how systems work and enjoy experimenting with new ideas.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 justify-center animate-fade-in-delay-2">
                    <button
                        onClick={scrollToProjects}
                        className="group px-8 py-3 bg-primary-light dark:bg-primary-dark text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-0.5 active:scale-95"
                    >
                        <span className="flex items-center gap-2">
                            View Projects
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </span>
                    </button>

                    <a
                        href="https://github.com/kezv166-web"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-text-light dark:text-text-dark rounded-lg font-medium transition-all duration-300 hover:border-primary-light dark:hover:border-primary-dark hover:shadow-lg hover:scale-105 hover:-translate-y-0.5 active:scale-95"
                    >
                        <span className="flex items-center gap-2">
                            GitHub
                            <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>
    )
}
