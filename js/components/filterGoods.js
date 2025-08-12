import getGoods from "./getGoods.js"
import renderCards from "./renderCards.js"
import { setRenderedGoods, getRenderedGoods } from "./renderedGoods.js"
import { getCurrentCity } from "./location.js"

let allGoods = null
let relevantGoods = null
let radioAll = null
let radioInstock = null
const checkboxList = document.querySelectorAll('.catalog-form__list-col .custom-checkbox__field')

export async function initForm() {
    allGoods = await getGoods()
    relevantGoods = allGoods
    radioAll = document.querySelector('#all-item')
    radioInstock = document.querySelector('#instock')

    const radioBtns = [radioAll, radioInstock]

    // События радио-кнопок
    radioBtns.forEach(btn => {
        btn.addEventListener('change', findRelevantGoods)
    })

    // События чекбоксов
    checkboxList.forEach(checkboxEl => {
        checkboxEl.addEventListener('change', filterGoods)
    })

    // кнопка "Сбросить фильтры"
    const buttonReset = document.querySelector('.catalog-form__reset')
    buttonReset.addEventListener('click', resetFilters)

    setCount()
}

function setCount() {
    const types = relevantGoods.reduce((acc, product) => {
        product.type.forEach(type => {
            acc[type] ? acc[type] += 1 : acc[type] = 1
        })
        return acc
    }, {})
    
    checkboxList.forEach(checkboxEl => {
        const count = types[checkboxEl.value] || 0
        const spanEl = document.querySelector(`.custom-checkbox--${checkboxEl.value} .custom-checkbox__count`)
        spanEl.textContent = count
    })
}

// Возвращает товары "Всё" или "в наличии" в зависимости от города
export async function findRelevantGoods() {
    if (document.querySelector('#instock').checked) {
        const city = getCurrentCity()
        relevantGoods = allGoods.filter(product => {
            return product.availability[city] > 0
        })
    }
    if (document.querySelector('#all-item').checked) {
        relevantGoods = allGoods
    }

    setCount()
    filterGoods()
}


function filterGoods() {
    const checkedValues = []
    let filteredGoods = []

    checkboxList.forEach(checkboxEl => {
        if (checkboxEl.checked) checkedValues.push(checkboxEl.value)
    })

    if (checkedValues.length < 1) filteredGoods = relevantGoods
    else {
        filteredGoods = relevantGoods.filter(product => {
            for (const type of product.type) {
                if (checkedValues.includes(type)) return true
            }
            return false
        })
    }

    setRenderedGoods(filteredGoods)
    renderCards(getRenderedGoods().slice(0, 6))
}

function resetFilters() {
    checkboxList.forEach(checkboxEl => {
        if (checkboxEl.checked) {
            checkboxEl.checked = false
        }
    })

    radioAll.checked = true
    findRelevantGoods()
    filterGoods()
}