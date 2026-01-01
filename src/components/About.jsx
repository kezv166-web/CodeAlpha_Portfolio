import { useEffect } from 'react'
import { animate } from 'animejs'

/**
 * About Component
 * Brief, honest introduction (4-5 lines max)
 */
export default function About() {
    // Anime.js scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate('.about-content', {
                            opacity: [0, 1],
                            translateY: [30, 0],
                            duration: 1000,
                            ease: 'outQuad'
                        })
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.3 }
        )

        const section = document.getElementById('about-section')
        if (section) observer.observe(section)

        return () => {
            if (section) observer.unobserve(section)
        }
    }, [])

    return (
        <section id="about-section" className="py-20 px-6">
            <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                    About Me
                </h2>

                {/* About Text */}
                <div className="about-content text-center text-lg leading-relaxed text-muted-light dark:text-muted-dark space-y-4" style={{ opacity: 0 }}>
                    <p>
                        I'm a beginner in tech who learns fast and enjoys understanding how systems work from the ground up.
                        I like experimenting with ideas, iterating on solutions, and building things that solve real problems.
                    </p>
                    <p>
                        Currently focused on frontend development and exploring AI/ML applications.
                        I'm looking for internship opportunities where I can contribute, learn, and grow alongside experienced teams.
                    </p>
                </div>
            </div>
        </section>
    )
}
