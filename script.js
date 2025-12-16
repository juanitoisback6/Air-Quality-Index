
let aqiInput = document.getElementById("aqiInput");
let answerO = document.getElementById("answerO");
 
let good = document.getElementById("good");
let moderate = document.getElementById("moderate");
let unhealthyS = document.getElementById("unhealthyS");
let unhealthy = document.getElementById("unhealthy");
let vUnhealthy = document.getElementById("vUnhealthy");
let hazardous = document.getElementById("hazardous");

good.classList.add("hide");
moderate.classList.add("hide");
unhealthyS.classList.add("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.add("hide");

 let aqi;  

 let answer;

 

let btnSubmit = document.getElementById("btnSubmit");

btnSubmit.addEventListener("click", ()=>{

     aqi = aqiInput.value;
const numero = Number(aqi);

     if (isNaN(numero) || aqi.trim() === ''){
          answer = ' El valor es un string o esta vacio';
 }else if (aqi < 51){
  answer = 'Good';
  good.classList.remove("hide");
  moderate.classList.add("hide");
unhealthyS.classList.add("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.add("hide");
} else if (aqi > 50 && aqi < 101 ) {
  answer = 'Moderate';
  moderate.classList.remove("hide");
  good.classList.add("hide");
 
unhealthyS.classList.add("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.add("hide");

} else if (aqi > 100 && aqi < 151) {
  answer = 'Unhealthy (Sensitive Groups)';

  good.classList.add("hide");
moderate.classList.add("hide");
unhealthyS.classList.remove("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.add("hide");
} else if (aqi > 150 && aqi < 201) {
  answer = 'Unhealthy';
  good.classList.add("hide");
moderate.classList.add("hide");
unhealthyS.classList.add("hide");
unhealthy.classList.remove("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.add("hide");
} else if (aqi > 200 && aqi < 301) {
  answer = 'Very Unhealthy';
  good.classList.add("hide");
moderate.classList.add("hide");
unhealthyS.classList.add("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.remove("hide");
hazardous.classList.add("hide");
} else {
  answer = 'Hazardous';
  good.classList.add("hide");
moderate.classList.add("hide");
unhealthyS.classList.add("hide");
unhealthy.classList.add("hide");
vUnhealthy.classList.add("hide");
hazardous.classList.remove("hide");
}
console.log(aqi);

answerO.textContent=answer;

})





 