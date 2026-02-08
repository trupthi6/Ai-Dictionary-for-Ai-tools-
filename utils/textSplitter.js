/**
 * Vanilla JS Text Splitter
 * Splits text content into words wrapped in spans for animation.
 * 
 * @param {HTMLElement} element - The element to split.
 */
export function splitText(element) {
    if (!element) return

    const text = element.innerText
    const words = text.split(' ')

    element.innerHTML = ''

    words.forEach((word, i) => {
        const span = document.createElement('span')
        span.innerHTML = word
        span.style.display = 'inline-block'
        span.style.willChange = 'transform, opacity'
        span.classList.add('word')

        element.appendChild(span)

        // Add space (except for last word)
        if (i < words.length - 1) {
            element.appendChild(document.createTextNode(' '))
        }
    })

    return element.querySelectorAll('.word')
}

