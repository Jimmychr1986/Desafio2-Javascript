const result = document.querySelector(".field1")
const buy = document.querySelector(".button")
const sum1 = document.querySelector("#qty1")
const sum2 = document.querySelector("#qty2")
const sum3 = document.querySelector("#qty3")

buy.addEventListener('click', () => {
    const total = Number(sum1.value) + Number(sum2.value) +Number(sum3.value) 

    if(total <= 10){
    result.innerHTML = `Llevas ${total} de Stickers`
    }
    else {
    result.innerHTML = 'Llevas demasiados Stickers'
    }

});