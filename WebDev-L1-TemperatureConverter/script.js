
function convertTemperature() {

    let temp = parseFloat(
        document.getElementById("temperature").value
    );

    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    let celsius;

    if (isNaN(temp)) {
        document.getElementById("result").innerText =
            "Please enter a temperature!";
        return;
    }

    // Convert input into Celsius

    if (from === "celsius") {
        celsius = temp;
    }
    else if (from === "fahrenheit") {
        celsius = (temp - 32) * 5 / 9;
    }
    else {
        celsius = temp - 273.15;
    }

    let result;

    // Convert Celsius into selected unit

    if (to === "celsius") {
        result = celsius;
    }
    else if (to === "fahrenheit") {
        result = (celsius * 9 / 5) + 32;
    }
    else {
        result = celsius + 273.15;
    }

    document.getElementById("result").innerText =
        "Result: " + result.toFixed(2) + " " +
        (to === "celsius" ? "°C" :
        to === "fahrenheit" ? "°F" : "K");
}

function resetConverter() {
    document.getElementById("temperature").value = "";
    document.getElementById("result").innerText =
        "Result will appear here";
    document.getElementById("fromUnit").value = "celsius";
    document.getElementById("toUnit").value = "fahrenheit";
}
