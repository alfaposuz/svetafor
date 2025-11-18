let qizil = document.querySelector(".block .qizil")
let sariq = document.querySelector(".block .sariq")
let yashil = document.querySelector(".block .yashil")
let start = document.querySelector(".start")

let ranglar = 0 // o - red, 1 - yellow , 2 - green
function svetafor() {
    if(ranglar == 0) {
       qizil.style.background = "red"
       sariq.style.background = "grey"
       yashil.style.background = "grey"
    }
    else if(ranglar == 1) {
       sariq.style.background = "gold"
       yashil.style.background = "grey"
       qizil.style.background = "grey"
    }
    else if(ranglar == 2) {
       yashil.style.background = "green"
       sariq.style.background = "grey"
       qizil.style.background = "grey"
    }

    ranglar++
    if(ranglar == 3 ) {
       ranglar = 0
    }
}
start.addEventListener("click", function () {
    svetafor()
    setInterval(svetafor, 1000)
})