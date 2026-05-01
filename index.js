
const input = document.getElementById("input")
const calculateBtn = document.getElementById("calculate-btn")
const result = document.getElementById("result")

let DateTime = luxon.DateTime

let Interval = luxon.Interval

const now = DateTime.now()

let birthDate ;
let userMonth ;
let month;
let years ;
let nowMonth = now.month


calculateBtn.addEventListener("click", ()=> {

    birthDate = DateTime.fromISO(input.value)
    userMonth = birthDate.month

    if(! birthDate.isValid) {
       console.error("invalid date")
       return
    }

    let i = Interval.fromDateTimes(birthDate, now )

    years = (Math.floor(i.length("years")))
    

    if(years) {

        if(userMonth > nowMonth) {

           month =  12 - (userMonth - nowMonth )

        } else if (nowMonth > userMonth) {

            month = nowMonth - userMonth

        }else if (nowMonth == userMonth) {
            years = years + 1
        }

        result.classList.remove("display")
        if(month == undefined) {
            result.innerText = `You are ${years} years old.`
        }else (
             result.innerText = `You are ${years} years ${month} months old.`
        )
       

    }
 
})



