/* 
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound 
*/

let meterToFeet = 3.281
let literToGallon = 0.264
let kgToPound = 2.204



let firstCal = document.getElementById("mt-ft")
let secondCal = document.getElementById("lt-gl")
let thirdCal = document.getElementById("kg-lb")



let unitRcvr = document.getElementById("unit-rcvr")
let convertBtn = document.getElementById("convert-btn")
// const yourValue = 0



convertBtn.addEventListener("click", function () {

  let yourValue = Number(unitRcvr.value)

  let meter = yourValue * meterToFeet
  let feet = yourValue / meterToFeet

  firstCal.textContent = ` ${yourValue} meter = ${meter.toFixed(3)} feet | ${yourValue} feet = ${feet.toFixed(3)} meters `



  let liter = yourValue * literToGallon
  let gallon = yourValue / literToGallon

  secondCal.textContent = ` ${yourValue} liters = ${liter.toFixed(3)} gallons | ${yourValue} gallons = ${gallon.toFixed(3)} liters `


let kilogram = yourValue * kgToPound
let pound = yourValue / kgToPound

thirdCal.textContent = ` ${yourValue} kilos = ${kilogram.toFixed(3)} pounds | ${yourValue} pounds = ${pound.toFixed(3)} kilos `
})