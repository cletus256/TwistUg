const toggle = document.querySelector('#toggle')
const menu = document.querySelector('#menu')
const narrow = matchMedia('(max-width: 54rem)')

function setMenu(open) {
    toggle.hidden = !narrow.matches
    toggle.setAttribute('aria-expanded', String(open))
}
setMenu(false)
narrow.addEventListener('change', () => setMenu(false))
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && event.target !== toggle) setMenu(false)
})
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false)
        toggle.focus()
    }
})

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.remove('pending')
            observer.unobserve(entry.target)
        }
    })
    document.querySelectorAll('.reveal').forEach(element => {
        if (element.getBoundingClientRect().top >= innerHeight) {
            element.classList.add('pending')
            observer.observe(element)
        }
    })
}

const form = document.querySelector('form')
form?.addEventListener('submit', async event => {
    event.preventDefault()
    const status = form.querySelector('[role=status]')
    const button = form.querySelector('button')
    button.disabled = true
    status.textContent = 'Sending your request...'
    try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form) })
        if (!response.ok) throw new Error()
        status.textContent = 'Thank you. Your quote request was sent.'
        form.reset()
    } catch {
        status.textContent = 'We could not confirm delivery. Please try again.'
    } finally {
        button.disabled = false
    }
})
