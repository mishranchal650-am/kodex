function calculateBMI(){

var height = 
document.getElementById("height").value;
var weight = document.getElementById("weight").value;

height = height / 100;

var bmi = weight / (height * height);

document.getElementById("result").innerHTML = " BMI Result: " + bmi.toFixed(2);

var category = "";

if(bmi < 18.5){
category = "Underweight";
}
else if(bmi < 24.9){
category = "Normal Weight";
}
else if(bmi < 29.9){
category = "Overweight";
}
else{
category = "Obese";
}

document.getElementById("category").innerHTML = category;

}

function clearAll(){

document.getElementById("height").value = "";
document.getElementById("weight").value = "";
document.getElementById("result").innerHTML = "";
document.getElementById("category").innerHTML = "";

}