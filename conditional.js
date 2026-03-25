console.log("conditional statements in js")
let gender ="boy"
if(gender=="boy"){
    console.log("he is a boy")
}
else{    console.log("she is a girl")
}
let age = 18
if(age>=18){
    console.log("he is an adult")
}
else{
    console.log("he is a child")
}
let day = "sunday"
switch(day){
    case "monday":
        console.log("today is monday")
        break
    case "tuesday":
        console.log("today is tuesday")
        break
    case "wednesday":
        console.log("today is wednesday")
        break
    case "thursday":
        console.log("today is thursday")
        break
    case "friday":
        console.log("today is friday")
        break
    case "saturday":
        console.log("today is saturday")
        break
    case "sunday":
        console.log("today is sunday")
        break
    default:
        console.log("invalid day")
}
// shift  + alt  + down arrow to copy the line and paste it below
if (gender == "boy" && age >= 18) {
    console.log("he is an adult boy")
}
else if (gender == "boy" && age < 18) {
    console.log("he is a child boy")
}
var employeeID;
var employee1 = "john"
employeeID = "12345"||employee1
console.log(employeeID)