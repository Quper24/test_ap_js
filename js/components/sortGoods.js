import { setRenderedGoods, getRenderedGoods } from "./renderedGoods.js"
import renderCards from "./renderCards.js"

export function initSort() {
    const selectEl = document.querySelector('.catalog__sort-select')

    selectEl.addEventListener('change', function() {
        sortGoods(getRenderedGoods(), selectEl)
    })
}

function sortGoods(renderedGoods, selectEl) {
    if (selectEl.value === 'price-min') {
        setRenderedGoods(renderedGoods.sort((a, b) => Number(a.price.new) - Number(b.price.new)))
    }
    else if (selectEl.value === 'price-max') {
        setRenderedGoods(renderedGoods.sort((a, b) => Number(b.price.new) - Number(a.price.new)))
    }
    else if (selectEl.value === 'rating-max') {
        setRenderedGoods(renderedGoods.sort((a, b) => Number(b.rating) - Number(a.rating)))
    }

    renderCards(getRenderedGoods().slice(0, 6))
    }