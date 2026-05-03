function calculateBMI() {
    
    let height = document.getElementById('heightval').value
    let weight = document.getElementById('weightval').value

    let age = document.getElementById("ageval").value

    height = height / 100

    if (height <= 0 || weight <= 0) {
        return document.getElementById('finalResult').innerHTML = "Enter the Valid Values"
    }

    if (!height || !weight || !age) {
        return alert("Enter All the Fields")

    }

    let bmi = (weight / (height * height)).toFixed(2)
    let category = ""
    let des = ""
    let color = ""

    if (bmi < 18.5) {
        category = "Underweight"
        des = "Body weight is lower than recommended for Good Health."
        color = "text-blue-500"
    }
    else if (bmi <= 24.9) {
        category = "Normal"
        des = "Body weight is within the Healthy range."
        color = "text-green-500"
    }
    else if (bmi <= 29.9) {
        category = "Overweight"
        des = "Body weight is above Normal and may increase Health risks."
        color = "text-yellow-500"
    }
    else if (bmi <= 39.9) {
        category = "Obese"
        des = "Excess body fat that can lead to Serious health problems."
        color = "text-orange-500"
    }
    else {
        category = "Severely Obese"
        des = "Very High body fat with significant Health risks."
        color = "text-red-500"
    }

    document.getElementById('finalResult').innerHTML = `Your BMI : <span class="text-2xl">${bmi} Kg/m<sup>2</sup></span> <br>
    <span class="${color} text-3xl">${category}</span>`

    document.getElementById("resultDes").innerHTML = `${des}`

    let arrow = document.getElementById("arrow");

    let position = 0;

    if (bmi < 18.5) {
        position = -167;
    }
    else if (bmi < 24.9) {
        position = -67;
    }
    else if (bmi < 29.9) {
        position = 67;
    }
    else if (bmi < 39.9) {
        position = 167;
    }
    else {
        position = 267;
    }

    arrow.style.transform = `translateX(${position - 50}%)`;

}
