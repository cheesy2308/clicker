const reg = document.querySelector(".registration");
const username = document.querySelector(".username");
const userpassword = document.querySelector(".userpassword");
const userPhone = document.querySelector(".userPhone");
const btnLog = document.querySelector(".log");
const btnReg = document.querySelector(".reg");

const usersmas = [{
    name: 'Maxutko',
    password: 'dhhewusd23233',
    phone: 7991826388,
    id: 1,
    coin: 0,
    power: 10,
    Auto: true,
},
{
    name: 'Gokgokgok',
    password: '1223hdoiif',
    phone: 7991826388,
    id: 2,
    coin: 1000,
    power: 5,
    Auto: false,
},
{
    name: 'Lila',
    password: '5473kjssdf',
    phone: 7991826388,
    id: 3,
    coin: 23001,
    power: 4,
    Auto: false,
}
]

function Close() {
    reg.style.display = 'none'
}

function RegUser() {
    for(i = 0; i <= usersmas.length; i++){
        if(usersmas[i] == undefined){
            // let id = Math.round(Math.random() * 1e10)
            let id = i + 1
            let user = {
                name: username.value,
                password: userpassword.value,
                phone: userPhone.value,
                id: id,
                coin: 0,
                power: 0,
                Auto: false,
            }
            usersmas.push(user)
            Close()
            break
        }
    }
}

function register() {
    reg.style.display = 'flex'
    btnReg.style.display = 'block'
    btnLog.style.display = 'none'
}

function log() {
    reg.style.display = 'flex'
    userPhone.style.display = 'none'
    btnReg.style.display = 'none'
    btnLog.style.display = 'block'
}

function logUser() {
    for(i=0; i <= usersmas.length; i++){
        let login = usersmas[i].name
        let pass = usersmas[i].password

        if(login == username.value && pass == userpassword.value){
            Close()
            alert('Успешный вход в аккаунт')
        }
    }
}

