import { useEffect } from 'react'
import { animate, stagger } from 'animejs'

/**
 * Learning Component
 * Displays verified certifications and credentials
 */
export default function Learning() {
    const certifications = [
        {
            title: 'Foundations of Prompt Engineering',
            provider: 'AWS',
            year: '2024'
        },
        {
            title: 'Introduction to Data Science',
            provider: 'Cisco',
            year: '2024'
        },
        {
            title: 'Git & GitHub',
            provider: 'Simplilearn',
            year: '2024'
        }
    ]

    // Anime.js scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate('.cert-card', {
                            translateX: [-50, 0],
                            opacity: [0, 1],
                            duration: 700,
                            delay: stagger(120),
                            ease: 'outCubic'
                        })
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.2 }
        )

        const section = document.getElementById('learning-section')
        if (section) observer.observe(section)

        return () => {
            if (section) observer.unobserve(section)
        }
    }, [])

    return (
        <section id="learning-section" className="py-20 px-6 bg-surface-light dark:bg-surface-dark">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Learning & Certifications
                </h2>

                {/* Certifications Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="cert-card group p-6 bg-background-light dark:bg-background-dark rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-primary-light dark:hover:border-primary-dark hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-default"
                            style={{ opacity: 0 }}
                        >
                            {/* Certification Title */}
                            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors duration-300">
                                {cert.title}
                            </h3>

                            {/* Provider */}
                            <p className="text-sm text-primary-light dark:text-primary-dark font-medium mb-1">
                                {cert.provider}
                            </p>

                            {/* Year */}
                            <p className="text-sm text-muted-light dark:text-muted-dark">
                                {cert.year}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
