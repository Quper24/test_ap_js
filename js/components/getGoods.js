export default async function getGoods() {
    try {
        const allGoodsJSON = await fetch('./data/data.json', {
            method: 'GET'
        })

        if (!allGoodsJSON.ok) {
            throw new Error(`Данные не загрузились. Ошибка ${allGoodsJSON.status} `)
        }
        const allGoods = await allGoodsJSON.json()
        return allGoods
    }
    // добавить какое-то окно ?
    catch (error) {
        console.log(error.message)
    }
}