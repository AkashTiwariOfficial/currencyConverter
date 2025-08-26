const BASE_URL = "GET https://open.er-api.com/v6/latest/USDt";

const dropDownSelects = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr =   document.querySelector(".to select");
const msg = document.querySelector(".msg");



for(let select of dropDownSelects){
    for(currCode in countryList){
       newOption = document.createElement("option");
       newOption.innerText = currCode;
       newOption.value = currCode;
       if (select.name === "from" && currCode === "USD" ){
              newOption.selected = "selected";
       } else if (select.name === "to" && currCode === "INR" ){
        newOption.selected = "selected";
 }
       select.append(newOption);
    }
    select.addEventListener("change", (event) => {
           updateFlag(event.target);
    });
}

const updateFlag = (element) => {
       let currCode = element.value;
       let countryCode = countryList[currCode];
       let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
       let img = element.parentElement.querySelector("img");
       img.src = newSrc;
}


const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
    
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[toCurr.value.toLowerCase()];
  console.log(data);
  console.log(rate);
    finalAmount = rate * amtVal;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};


btn.addEventListener("click", (evt) => {
    evt.preventDefault();
});

window.addEventListener("load", () => {
    updateExchangeRate();
});

/* 
const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
let resposne = await fetch(URL);
let data = await response.json();
console.log(data);
 */