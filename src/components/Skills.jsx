import { useEffect } from 'react'
import { animate, stagger } from 'animejs'

/**
 * Skills Component
 * Displays technical skills as clean tags without progress bars
 */
export default function Skills() {
    const skills = [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Tailwind CSS',
        'Node.js',
        'Git & GitHub',
        'Prompt Engineering (foundational)'
    ]

    // Anime.js scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate('.skill-tag', {
                            translateY: [30, 0],
                            opacity: [0, 1],
                            duration: 600,
                            delay: stagger(100),
                            ease: 'outQuad'
                        })
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.2 }
        )

        const section = document.getElementById('skills-section')
        if (section) observer.observe(section)

        return () => {
            if (section) observer.unobserve(section)
        }
    }, [])

    return (
        <section id="skills-section" className="py-20 px-6 bg-surface-light dark:bg-surface-dark">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Skills
                </h2>

                {/* Skills Grid */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {skills.map((skill, index) => (
                        <span
                            key={index}
                            className="skill-tag px-5 py-2.5 bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium transition-all duration-300 hover:border-primary-light dark:hover:border-primary-dark hover:shadow-md hover:scale-105 hover:-translate-y-1 cursor-default"
                            style={{ opacity: 0 }}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
