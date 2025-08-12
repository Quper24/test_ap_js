import { addGood } from "./basket.js"
import getGoods from "./getGoods.js"

export async function renderSlider() {
    const allGoods = await getGoods()
    const promoGoods = allGoods.filter(good => good?.goodsOfDay === true)
    const ulEl = document.querySelector('.swiper-wrapper')
    promoGoods.forEach(good => {
        const dirtyHTML = `<li class="day-products__item swiper-slide">
              <div class="product-card product-card--small">
                <div class="product-card__visual">
                  <img class="product-card__img" src="${good.image}" height="344" width="290"
                    alt="Изображение товара">
                  <div class="product-card__more">
                    <a href="#" data-id="${good.id}" class="product-card__link btn btn--icon">
                      <span class="btn__text">В корзину</span>
                      <svg width="24" height="24" aria-hidden="true">
                        <use xlink:href="images/sprite.svg#icon-basket"></use>
                      </svg>
                    </a>
                    <a href="#" class="product-card__link btn btn--secondary">
                      <span class="btn__text">Подробнее</span>
                    </a>
                  </div>
                </div>
                <div class="product-card__info">
                  <h2 class="product-card__title">${good.name}</h2>
                  <span class="product-card__old">
                    <span class="product-card__old-number">${good.price.old}</span>
                    <span class="product-card__old-add">₽</span>
                  </span>
                  <span class="product-card__price">
                    <span class="product-card__price-number">${good.price.new}</span>
                    <span class="product-card__price-add">₽</span>
                  </span>
                  <div class="product-card__tooltip tooltip">
                    <button class="tooltip__btn" aria-label="Показать подсказку">
                      <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                        <path d="M1.00879 4.24878H2.15927V8.50055" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M0.999756 8.50021H3.31006" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2.10017 1.24435C2.10017 1.38248 1.98819 1.49445 1.85006 1.49445C1.71193 1.49445 1.59996 1.38248 1.59996 1.24435C1.59996 1.10622 1.71193 0.994245 1.85006 0.994245" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M1.8501 0.994141C1.98823 0.994141 2.1002 1.10612 2.1002 1.24424" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </button>
                    <div class="tooltip__content">
                      <span class="tooltip__text">Наличие товара по городам:</span>
                      <ul class="tooltip__list">
                        <li class="tooltip__item">
                          <span class="tooltip__text">Москва: <span class="tooltip__count">${good.availability.moscow}</span></span>
                        </li>
                        <li class="tooltip__item">
                          <span class="tooltip__text">Оренбург: <span class="tooltip__count">${good.availability.orenburg}</span></span>
                        </li>
                        <li class="tooltip__item">
                          <span class="tooltip__text">Санкт-Петербург: <span class="tooltip__count">${good.availability.saintPetersburg}</span></span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>`

            const cleanHTML = DOMPurify.sanitize(dirtyHTML);
            ulEl.insertAdjacentHTML('beforeend', cleanHTML)

            const buttonAdd = ulEl.querySelector(`.product-card__link[data-id="${good.id}"]`)
            buttonAdd.addEventListener('click', function() {
                addGood(good)
            })
      })
    startSlider()
}

function startSlider() {
    const slider = new Swiper('.swiper', {
        direction: 'horizontal',
        spaceBetween: 40,
        slidesPerView: 4,
    
        navigation: {
        nextEl: '.day-products__navigation-btn--next',
        prevEl: '.day-products__navigation-btn--prev',
      },
    })
}
