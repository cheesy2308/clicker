const clickercat = document.getElementById("clickercat")
const count = document.getElementById("count")
const ClickPower = document.getElementById("power")
const Auto = document.getElementById("Auto")
const double = document.getElementById("double")
const AutoClickPower = document.getElementById("AutoClickPower")
const Progress = document.getElementById("ProgressLiga")



let coin = localStorage.getItem('coin') ? Number(localStorage.coin) : 0;
let power = 1
let pricePower = 100
let priceauto = 20000
let pricedouble = 1000
let priceautopower = 500
let AP = 100

function GetCoin(){
    coin = coin + power
    count.innerHTML = `${coin}`
    Storage_count()
    
}

function ClickPowerUp(){
    if (coin >= pricePower){
        power = power + 1
        coin = coin - pricePower
        pricePower = Math.round(pricePower + (pricePower * 0,8 * 5))
        ClickPower.innerHTML = `${pricePower}`
        count.innerHTML = `${coin}`
        Storage_count()
    } else {
        alert('У вас недостаочно средств!')
    }
}

function BuyAuto(){
    if(coin >= priceauto){
        coin = coin - priceauto
        Auto.innerHTML = `Куплено!`
        count.innerHTML = `${coin}`
        Storage_count()
        
        setInterval(() => {
            coin = coin + 100
            count.innerHTML = `${coin}`
            Storage_count()
            clickercat.style.margin = '0 0 -120px -150px'

        }, 1000)

        setInterval ( () => {clickercat.style.margin = '0 0 0 -150px'}, 2000)

    } else {
        alert('У вас недостаочно средств!')
    }
}

function Buydouble(){
    if (coin >= pricedouble){
        power = power + 1
        coin = coin - pricedouble
        pricedouble = pricedouble + 500
        double.innerHTML = `${pricedouble}`
        count.innerHTML = `${coin}`
        Storage_count()
    } else {
        alert('У вас недостаочно средств!')
    }
}

function Autopower(){
    Auto = AP * 2
}

if (coin >= 1000000){
    Progress.innerHTML = 'Золотая Лига'
} else if (coin >= 100000){
    Progress.innerHTML = 'Серебрянная Лига'
} else if (coin >= 10000){
    Progress.innerHTML = 'Бронзовая Лига'
}

function Storage_count() {
    localStorage.coin = coin
}




// let x = [11, 32, [], false]
// let matrix = [
//     [1, 0, 0, 0]
//     [0, 1, 0, 0]
//     [0, 0, 1, 0]
//     [0, 0, 0, 1]
// ]
// matrix [1][1]
// let users = [
//     {name: 'MAX',
//     coins: 123112,
//     id: 1221331341
//     }
//     {name: 'Gosha',
//     coins: 12311,
//     id: 1221331342
//     }
// ]
// delete users[1]
// let user2 = {name: Marina, coins: 121343, id: 1221331343}
// users.push(user2)
// let user3 = {name: Pes, coins: 12323452, id: 1221331344}
// users.unshift(user3)
// users.shift(0)
// users.pop()