const bodyEl = document.querySelector('body')

export function initValidator() {
    const validator = new JustValidate('.questions__form')
    validator
        .addField('#name', [
        {
            rule: 'required',
            errorMessage: 'Поле обязательно для заполнения'
        },
        {
            rule: 'minLength',
            value: 3,
            errorMessage: 'Минимальное число символов - 3'
        },
        {
            rule: 'maxLength',
            value: 20,
            errorMessage: 'Максимальное число символов - 20'
        }
        ])
        .addField('#email', [
        {
            rule: 'required',
            errorMessage: 'Поле обязательно для заполнения'
        },
        {
            rule: 'email',
            errorMessage: 'Почта введена неверно'
        }
        ])
        .addField('#agree', [
        {
            rule: 'required',
            errorMessage: 'Согласие обязательно для отправки заявки'
        }
        ])
        .onSuccess( async function(e) {
            e.preventDefault()

            const form = e.target
            const data = new FormData(form)

            try {
                const response = await fetch('https://httpbin.org/post', {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                })

                if (!response.ok) {
                    throw new Error(`Ошибка ${response.status}`)
                }
            
                initModalWindow()
            }
            catch (error) {
                console.error(error.message)
                initModalWindow(true)
            }
        })   
}

let windowEl = null
let overlayEl = null

function initModalWindow(error=false) {
    windowEl = document.createElement('div')
    windowEl.classList.add('modal-window')

    overlayEl = document.createElement('div')
    overlayEl.classList.add('overlay')

    const pEl = document.createElement('p')
    
    const buttonClose = document.createElement('button')
    buttonClose.classList.add('modal-window__close')
    const dirtyHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 8L16 16" stroke="currentColor" stroke-width="2"/>
        <path d="M16 8L8 16" stroke="currentColor" stroke-width="2"/>
        </svg>`

    const cleanHTML = DOMPurify.sanitize(dirtyHTML);
    buttonClose.innerHTML = cleanHTML

    buttonClose.addEventListener('click', closeModalWindow)
    
    if (error) {
        pEl.classList.add('modal-window__text','modal-window__text--error')
        pEl.textContent = 'Произошла ошибка...'
    }
    else {
        pEl.classList.add('modal-window__text')
        pEl.textContent = 'Заявка успешно отправлена !'
    }

    const timerEl = initTimer()

    windowEl.append(buttonClose, pEl, timerEl)
    bodyEl.append(windowEl, overlayEl)
}

function closeModalWindow() {
    if (windowEl) {
            windowEl.remove()
        }
    if (overlayEl) {
        overlayEl.remove()
    }
}

function initTimer() {
    const timerEl = document.createElement('div')
    timerEl.classList.add('modal-window__timer')
    timerEl.style.opacity = '1'

    let seconds = 5
    timerEl.textContent = seconds

    function startTimer() {
        seconds--
        timerEl.textContent = seconds
        if (seconds === 0) {
            clearInterval(timer)
            closeModalWindow()
        }
    }

    const timer = setInterval(() => {
        startTimer()
    }, 1000)

    return timerEl
}
