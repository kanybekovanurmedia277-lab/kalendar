let date = document.getElementById('date')
let getyear = document.getElementById('year')
let week = document.getElementById('weekday')
let getmonth = document.getElementById('month')
let now = new Date()

date.innerText = now.getDate()
getyear.innerText = now.getFullYear()
week.innerText = now.getDay()
getmonth.innerText = now.getMonth

if(now.getDay() ==1){
    week.innerText = 'понидельник'
}else if(now.getDay() ==2){
    week.innerText = 'вторник'
}else if(now.getDay() ==3){
    week.innerText = 'среда'
}else if(now.getDay() ==4){
    week.innerText = 'четверг'
}else if(now.getDay() ==5){
    week.innerText = 'пятница'
}else if(now.getDay() ==6){
    week.innerText = 'субота'
}else if(now.getDay() ==7){
    week.innerText = 'воскрсенье'
}


let month = [
'Январь',
'Февраль',
'Март',
'Апрель',
'Май',
'Июнь',
'Июль',
'Август',
'Сентябрь',
'Октябрь',
'Ноябрь',
'Декабрь'
]
getmonth.innerText = month[now.getMonth()]