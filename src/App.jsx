import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Learning from './components/Learning'
import About from './components/About'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'

function App() {
    // Dark mode state management
    const [darkMode, setDarkMode] = useState(() => {
        try {
            // Check localStorage or default to light mode
            const saved = localStorage.getItem('darkMode')
            return saved ? JSON.parse(saved) : false
        } catch (error) {
            console.error('Error parsing darkMode from localStorage:', error)
            return false
        }
    })

    // Apply dark mode class to html element
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('darkMode', JSON.stringify(darkMode))
    }, [darkMode])

    const toggleDarkMode = () => {
        setDarkMode(!darkMode)
    }

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300">
            {/* Theme Toggle Button */}
            <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            {/* Portfolio Sections */}
            <Hero />
            <Skills />
            <Projects />
            <Learning />
            <About />
            <Contact />

            {/* Footer */}
            <footer className="py-6 text-center text-sm text-muted-light dark:text-muted-dark border-t border-gray-200 dark:border-gray-800">
                <p>© 2024 Harshal Sharda. Built with React & Tailwind CSS.</p>
            </footer>
        </div>
    )
}

export default App
