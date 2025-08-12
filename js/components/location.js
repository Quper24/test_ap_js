import { findRelevantGoods } from "./filterGoods.js"

const locationSpanEl = document.querySelector('.location__city-name')
const cityMap = {
    'Москва': 'moscow',
    'Оренбург': 'orenburg',
    'Санкт-Петербург': 'saintPetersburg',
}

let currentCity = 'orenburg'

export function locationInit() {
    const buttonLocationEl = document.querySelector('.location__city')
    
    buttonLocationEl.addEventListener('click', function() {
        buttonLocationEl.classList.toggle('location__city--active')
    })
    
    const locationList = document.querySelectorAll('.location__sublink')
    locationList.forEach(locationBtn => {
        locationBtn.addEventListener('click', function() {
            locationSpanEl.textContent = this.textContent
            buttonLocationEl.classList.toggle('location__city--active')
            setCurrentCity(locationSpanEl.textContent)
            findRelevantGoods()
        })      
    });
}

export function getCurrentCity() {
    if (currentCity) {
        return currentCity
    } 
}

function setCurrentCity(value) {
    if (cityMap[value]) {
        currentCity = cityMap[value]
    }
}
