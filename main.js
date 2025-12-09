const endpoint = "http://10.163.43.10";

// Fungsi untuk update UI berdasarkan status
function updateLedUI(ledName, status) {
    const ledButton = document.getElementById(`led${ledName}`);
    const ledImage = document.getElementById(`${ledName.toLowerCase()}LedImage`);
    
    if (status === "ON") {
        ledButton.style.backgroundColor = "red";
        ledImage.src = "./assets/led-on.png";
        ledButton.textContent = "TURN OFF";
    } else {
        ledButton.style.backgroundColor = "#579fff";
        ledImage.src = "./assets/led-off.png";
        ledButton.textContent = "TURN ON";
    }
}

// Fungsi GET untuk mendapatkan status LED
function getDapurLed() {
    fetch(endpoint + "/dapur", {method: "GET"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Dapur", result);
        })
        .catch(error => console.error("Error getting dapur LED:", error));
}

function getTamuLed() {
    fetch(endpoint + "/tamu", {method: "GET"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Tamu", result);
        })
        .catch(error => console.error("Error getting tamu LED:", error));
}

function getMakanLed() {
    fetch(endpoint + "/makan", {method: "GET"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Makan", result);
        })
        .catch(error => console.error("Error getting makan LED:", error));
}

function getToiletLed() {
    fetch(endpoint + "/toilet", {method: "GET"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Toilet", result);
        })
        .catch(error => console.error("Error getting toilet LED:", error));
}

// Fungsi SET untuk toggle LED
function setDapurLed() {
    fetch(endpoint + "/dapur", {method: "POST"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Dapur", result);
        })
        .catch(error => console.error("Error setting dapur LED:", error));
}

function setTamuLed() {
    fetch(endpoint + "/tamu", {method: "POST"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Tamu", result);
        })
        .catch(error => console.error("Error setting tamu LED:", error));
}

function setMakanLed() {
    fetch(endpoint + "/makan", {method: "POST"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Makan", result);
        })
        .catch(error => console.error("Error setting makan LED:", error));
}

function setToiletLed() {
    fetch(endpoint + "/toilet", {method: "POST"})
        .then(response => response.text())
        .then(result => {
            updateLedUI("Toilet", result);
        })
        .catch(error => console.error("Error setting toilet LED:", error));
}

// Load semua status LED saat halaman dimuat
function loadAllLedStatus() {
    getDapurLed();
    getTamuLed();
    getMakanLed();
    getToiletLed();
}

// Jalankan saat halaman dimuat
loadAllLedStatus();

// Optional: Auto-refresh status setiap 5 detik untuk memastikan sinkronisasi
setInterval(loadAllLedStatus, 5000);