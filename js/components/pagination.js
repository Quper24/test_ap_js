import getGoods from "./getGoods.js";
import renderCards from "./renderCards.js";
import { getRenderedGoods } from "./renderedGoods.js";

export async function paginationInit() {
    let renderedGoods = getRenderedGoods()
    if (renderedGoods.length < 1) {
        renderedGoods = await getGoods()
    }

    const olEl = document.querySelector('.catalog__pagination')
    olEl.innerHTML = ''

    const pages = Math.ceil(renderedGoods.length / 6)

    for (let i = 1; i <= pages; i++) {
        const liEl = document.createElement('li')
        liEl.classList.add('catalog__pagination-item')

        const buttonEl = document.createElement('button')
        buttonEl.classList.add('catalog__pagination-link')
        buttonEl.textContent = String(i)

        buttonEl.addEventListener('click', function() {
            renderCards(renderedGoods.slice(6 * (i - 1), 6 * i))
        })

        liEl.append(buttonEl)
        olEl.append(liEl)
    }
}