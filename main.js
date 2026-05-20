function checkHeatIndex() {
    let temp = parseFloat(document.getElementById("temperatureInput").value);
    let humidity = parseFloat(document.getElementById("humidityInput").value);

    let heatIndex = temp + (0.33 * humidity) - 4;
    let statusText = "";

    if (heatIndex < 27) {
        statusText = "Normal";

    } else if (heatIndex >= 27 && heatIndex < 32) {
        statusText = "Caution";

    } else if (heatIndex >= 32 && heatIndex < 41) {
        statusText = "Extreme Caution";

    } else if (heatIndex >= 41 && heatIndex < 52) {
        statusText = "Danger";

    } else {
        statusText = "Extreme Danger";
    }

    document.getElementById("result").innerText = "Heat Index: " + heatIndex.toFixed(1) + " °C";
    document.getElementById("status").innerText = "Status: " + statusText;
}