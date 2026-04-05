
const login = document.querySelector(".button")
const result = document.querySelector(".p")

login.addEventListener('click', () => {

    const number1 = document.querySelector('#list1')
    const number2 = document.querySelector('#list2')
    const number3 = document.querySelector('#list3')
    const password = `${number1.value}${number2.value}${number3.value}`

    if(password === "911"){
        result.innerHTML = 'Password 1 Correcto'
}
    else if (password === "714"){
        result.innerHTML = 'Password 2 Correcto'
}
    else {
        result.innerHTML = 'Password Incorrecto'
    }
}) ;