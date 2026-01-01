import { useEffect } from 'react'
import { animate, stagger } from 'animejs'

/**
 * Projects Component
 * Showcases 3 real projects with Problem, Solution, Tech Stack, and Key Learning
 */
export default function Projects() {
    const projects = [
        {
            title: 'MedConnect',
            problem: 'Patients struggle to find and book appointments with healthcare providers efficiently.',
            solution: 'Built a web platform that connects patients with doctors, enabling easy appointment scheduling and management.',
            techStack: ['React', 'Node.js', 'CSS'],
            keyLearning: 'Learned how to structure a full-stack application and handle user authentication flows.'
        },
        {
            title: 'Prompt Styler',
            problem: 'Writing effective prompts for AI models requires understanding different formatting styles and structures.',
            solution: 'Created a browser extension that helps users refine prompts by applying different styles (Professional, JSON, Chain-of-Thought, etc.).',
            techStack: ['JavaScript', 'Chrome Extension API', 'HTML/CSS'],
            keyLearning: 'Gained experience with browser APIs and understanding how to structure prompts for better AI outputs.'
        },
        {
            title: 'Job Synergy',
            problem: 'Job seekers need a centralized way to track applications and prepare for interviews.',
            solution: 'Developed a job tracking application that helps users organize applications, deadlines, and interview preparation.',
            techStack: ['React', 'JavaScript', 'Local Storage'],
            keyLearning: 'Improved my understanding of state management and data persistence in frontend applications.'
        }
    ]

    // Anime.js scroll animation for project cards
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate('.project-card', {
                            scale: [0.9, 1],
                            translateY: [40, 0],
                            opacity: [0, 1],
                            duration: 800,
                            delay: stagger(150),
                            ease: 'outExpo'
                        })
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )

        const section = document.getElementById('projects')
        if (section) observer.observe(section)

        return () => {
            if (section) observer.unobserve(section)
        }
    }, [])

    return (
        <section id="projects" className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Projects
                </h2>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="project-card group p-6 bg-surface-light dark:bg-surface-dark rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:border-primary-light dark:hover:border-primary-dark hover:shadow-xl hover:scale-105 hover:-translate-y-2"
                            style={{ opacity: 0 }}
                        >
                            {/* Project Title */}
                            <h3 className="text-xl font-semibold mb-4 text-primary-light dark:text-primary-dark group-hover:scale-105 transition-transform duration-300">
                                {project.title}
                            </h3>

                            {/* Problem */}
                            <div className="mb-3">
                                <h4 className="text-sm font-semibold text-muted-light dark:text-muted-dark mb-1">
                                    Problem
                                </h4>
                                <p className="text-sm leading-relaxed">
                                    {project.problem}
                                </p>
                            </div>

                            {/* Solution */}
                            <div className="mb-3">
                                <h4 className="text-sm font-semibold text-muted-light dark:text-muted-dark mb-1">
                                    Solution
                                </h4>
                                <p className="text-sm leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>

                            {/* Tech Stack */}
                            <div className="mb-3">
                                <h4 className="text-sm font-semibold text-muted-light dark:text-muted-dark mb-2">
                                    Tech Stack
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-2 py-1 bg-background-light dark:bg-background-dark text-xs rounded border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:border-primary-light dark:hover:border-primary-dark hover:scale-110"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Key Learning */}
                            <div>
                                <h4 className="text-sm font-semibold text-muted-light dark:text-muted-dark mb-1">
                                    Key Learning
                                </h4>
                                <p className="text-sm leading-relaxed italic">
                                    {project.keyLearning}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
