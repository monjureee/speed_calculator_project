const distance=document.getElementById("distance");
const time=document.getElementById("time");
const speedBtn=document.getElementById("speedBtn");
const resetBtn=document.getElementById("resetBtn");
const output=document.getElementById("output");

function calculation(event){
    event.preventDefault();
    let result= Number(distance.value) / Number(time.value);
    output.innerHTML="your speed:"+ result;
}

speedBtn.addEventListener("click", calculation);


function reset(event){
    event.preventDefault();
    output.innerHTML="";
}
resetBtn.addEventListener('click',reset);
