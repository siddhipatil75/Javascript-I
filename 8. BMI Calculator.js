let weight = 60;
let height = 1.7;

let bmi = weight / (height * height);

console.log("BMI:", bmi.toFixed(2));

if (bmi < 18.5)
    console.log("Underweight");
else if (bmi < 25)
    console.log("Normal");
else
    console.log("Overweight");