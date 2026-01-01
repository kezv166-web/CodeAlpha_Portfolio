import { useEffect } from 'react'
import { animate, stagger } from 'animejs'

/**
 * Custom hook for scroll-triggered animations using anime.js
 * Animates elements when they come into viewport
 */
export const useScrollAnimation = () => {
    useEffect(() => {
        // Intersection Observer for scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const element = entry.target

                    // Get animation type from data attribute
                    const animationType = element.getAttribute('data-anime')

                    if (animationType === 'fade-up') {
                        animate(element, {
                            translateY: [50, 0],
                            opacity: [0, 1],
                            duration: 800,
                            ease: 'outExpo'
                        })
                    } else if (animationType === 'fade-in') {
                        animate(element, {
                            opacity: [0, 1],
                            duration: 1000,
                            ease: 'outQuad'
                        })
                    } else if (animationType === 'scale-in') {
                        animate(element, {
                            scale: [0.8, 1],
                            opacity: [0, 1],
                            duration: 600,
                            ease: 'outBack'
                        })
                    } else if (animationType === 'slide-left') {
                        animate(element, {
                            translateX: [100, 0],
                            opacity: [0, 1],
                            duration: 800,
                            ease: 'outExpo'
                        })
                    } else if (animationType === 'slide-right') {
                        animate(element, {
                            translateX: [-100, 0],
                            opacity: [0, 1],
                            duration: 800,
                            ease: 'outExpo'
                        })
                    }

                    // Unobserve after animation
                    observer.unobserve(element)
                }
            })
        }, observerOptions)

        // Observe all elements with data-anime attribute
        const animatedElements = document.querySelectorAll('[data-anime]')
        animatedElements.forEach((el) => observer.observe(el))

        return () => {
            animatedElements.forEach((el) => observer.unobserve(el))
        }
    }, [])
}

/**
 * Stagger animation for child elements
 */
export const useStaggerAnimation = (selector, delay = 100) => {
    useEffect(() => {
        const elements = document.querySelectorAll(selector)

        if (elements.length > 0) {
            animate(elements, {
                translateY: [30, 0],
                opacity: [0, 1],
                duration: 600,
                delay: stagger(delay),
                ease: 'outQuad'
            })
        }
    }, [selector, delay])
}
