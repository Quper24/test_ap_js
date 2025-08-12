// получить localStorage, отрисовать корзину. Если localStorage = [], то отображать пустую коризну
// Для этого должен быть - рендер корзины
// при добавлении также берем из localStorage, добавляем и также делаем рендер

export function initBasket() {
    const buttonEl = document.querySelector('.header__user-btn')
    const basketWindowEl = document.querySelector('.basket')

    buttonEl.addEventListener('click', function() {
        basketWindowEl.classList.toggle('basket--active')
        renderBasket()
    })

    numOfGoodsInBasket()
}

export function numOfGoodsInBasket() {
    const numEl = document.querySelector('.header__user-count')
    numEl.textContent = JSON.parse(localStorage.getItem('goods')).length
}

export function renderBasket() {
    const goodsInBasket = JSON.parse(localStorage.getItem('goods')) ?? []
    numOfGoodsInBasket()
    
    const basketEl = document.querySelector('.basket.basket--active')
    
    if (basketEl) {
        const basketEmptyEl = document.querySelector('.basket__empty-block')
        const ulEl = document.querySelector('.basket__list')
        ulEl.innerHTML = ''
    
        const buttonBasketEl = document.createElement('a')
        buttonBasketEl.classList.add('basket__btn',  'btn')
        buttonBasketEl.setAttribute('href', '#')
        buttonBasketEl.textContent = 'Перейти к оформлению'
        
        if (goodsInBasket.length !== 0) {
            basketEmptyEl.style.display = 'none'
            
            goodsInBasket.forEach((good, index) => {
                const liEl = document.createElement('li')
                liEl.classList.add('basket__item')

                const dirtyHTML = `
                    <div class="basket__img">
                      <img src="${good.image}" alt="Фотография товара" height="60" width="60">
                    </div>
                    <span class="basket__name">${good.name}</span>
                    <span class="basket__price">${good.price.new} руб</span>
                    <button class="basket__close" data-index="${index}" type="button">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 8L16 16" stroke="currentColor" stroke-width="2"/>
                        <path d="M16 8L8 16" stroke="currentColor" stroke-width="2"/>
                      </svg>
                    </button>`
    
            const cleanHTML = DOMPurify.sanitize(dirtyHTML);
            liEl.innerHTML = cleanHTML
            ulEl.append(liEl)
    
            const buttonCloseEl = liEl.querySelector('.basket__close')
            buttonCloseEl.addEventListener('click', function() {
                const index = Number(this.dataset.index)
                const goodsInBasket = JSON.parse(localStorage.getItem('goods')).filter((elem, i) =>  i !== index)
                localStorage.setItem('goods', JSON.stringify(goodsInBasket))
                renderBasket()
        })
            })
            if (!basketEl.querySelector('.basket__btn.btn')) {
                basketEl.append(buttonBasketEl)
            }
        }
    
        else {
            basketEmptyEl.style.display = 'block'
            if (basketEl.querySelector('.basket__btn.btn')) {
                basketEl.querySelector('.basket__btn.btn').remove()
            }
        }
    }
}

export function addGood(good) {
    const goodsInBasket = JSON.parse(localStorage.getItem('goods')) ?? []
    goodsInBasket.push(good)
    localStorage.setItem('goods', JSON.stringify(goodsInBasket))

    renderBasket()
}