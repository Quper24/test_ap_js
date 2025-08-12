import getGoods from "./getGoods.js"

let renderedGoods = []
    
function setRenderedGoods(goodsArray) {
    renderedGoods = goodsArray
}

function getRenderedGoods() {
    return renderedGoods
}

export {
    setRenderedGoods,
    getRenderedGoods

}