import {locationInit} from "./components/location.js";
import renderCards from "./components/renderCards.js";
import getGoods from "./components/getGoods.js";
import {initForm} from "./components/filterGoods.js";
import {initSort} from "./components/sortGoods.js";
import { initBasket } from "./components/basket.js";
import { initAccordion } from "./components/accordion.js";
import { renderSlider } from "./components/slider.js";
import initBurger from "./components/burger.js";
import { initValidator } from "./components/form.js";
import { paginationInit } from "./components/pagination.js";

window.addEventListener('DOMContentLoaded', async() => {
    const initialCards = await getGoods()
    initBurger()
    locationInit()
    renderCards(initialCards.slice(0, 6))
    initForm()
    initSort()
    initBasket()
    initAccordion()
    renderSlider()
    initValidator()
    paginationInit()
});
