// LPG Saathi – Indian Rasoi Tracker
// Estimates gas usage based on Indian cooking activities and time

// Constants
const FULL_CYLINDER = 14.2;   // kg
const BURNER_RATE = 0.1;      // kg per hour (typical LPG stove ~0.1 kg/hour per burner)
// So per minute: 0.1/60 ≈ 0.001667 kg

function kgForMinutes(minutes) {
    return (minutes / 60) * BURNER_RATE;
}

// Default cooking times for Indian dishes (in minutes) – typical for a family of 4
const defaultTimes = {
    chapati: 25,   // making 8-10 chapatis
    dal: 20,       // pressure cooker + tadka
    rice: 20,
    fry: 15,       // frying pakoras or eggs
    boil: 12,      // boiling potatoes/eggs
    tea: 8,
    sabzi: 25      // vegetable curry
};

let currentGas = FULL_CYLINDER;
let usageHistory = []; // { date: "YYYY-MM-DD", kg: number, description: string }

// DOM elements
const meterFill = document.getElementById('meterFill');
const gasDisplay = document.getElementById('gasDisplay');
const resetBtn = document.getElementById('resetBtn');
const historyList = document.getElementById('historyList');
const avgDisplay = document.getElementById('avgDisplay');
const daysLeft = document.getElementById('daysLeft');
const adviceBox = document.getElementById('adviceBox');
const customTimePanel = document.getElementById('customTimePanel');
const customMinutes = document.getElementById('customMinutes');
const logCustomBtn = document.getElementById('logCustomBtn');
const directMinutes = document.getElementById('directMinutes');
const logDirectBtn = document.getElementById('logDirectBtn');

// Load from localStorage
function loadData() {
    const savedGas = localStorage.getItem('lpgSaathiGas');
    const savedHistory = localStorage.getItem('lpgSaathiHistory');
    if (savedGas !== null) currentGas = parseFloat(savedGas);
    if (savedHistory !== null) usageHistory = JSON.parse(savedHistory);
    else usageHistory = [];
    updateUI();
}

function saveData() {
    localStorage.setItem('lpgSaathiGas', currentGas);
    localStorage.setItem('lpgSaathiHistory', JSON.stringify(usageHistory));
}

function updateUI() {
    // Meter
    let percent = (currentGas / FULL_CYLINDER) * 100;
    percent = Math.min(100, Math.max(0, percent));
    meterFill.style.width = percent + '%';
    gasDisplay.innerText = `Remaining: ${currentGas.toFixed(2)} kg (${percent.toFixed(1)}%)`;

    // History list
    historyList.innerHTML = '';
    const last7 = usageHistory.slice(-7).reverse();
    last7.forEach(entry => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${entry.date}</span><span>${entry.kg.toFixed(2)} kg - ${entry.desc}</span>`;
        historyList.appendChild(li);
    });

    // Average daily usage (last 7 days)
    let avg = 0;
    if (usageHistory.length > 0) {
        const total = usageHistory.reduce((sum, e) => sum + e.kg, 0);
        avg = total / usageHistory.length;
    }
    avgDisplay.innerText = avg.toFixed(2) + ' kg/day';

    // Days left
    let days = '∞';
    if (avg > 0) days = (currentGas / avg).toFixed(1);
    daysLeft.innerText = days + ' days';

    // Advice
    let advice = '';
    if (currentGas < 1.5) advice = '🚨 CRITICAL: Less than 1.5kg! Only boil water and make tea. Share if possible.';
    else if (currentGas < 3.5) advice = '⚠️ LOW GAS: Reduce frying, use pressure cooker, cook once a day.';
    else if (avg > 0.6) advice = '📉 High usage! Try to reduce by 20% – use lid, soak dal/chana before cooking.';
    else if (avg > 0.3) advice = '✅ Moderate usage. Keep conserving – every kg helps the nation.';
    else advice = '🌟 Excellent! You are a war-time hero. Share tips with neighbours.';
    adviceBox.innerText = advice;

    saveData();
}

function logUsage(kg, description) {
    if (kg <= 0) {
        alert('Please enter positive usage.');
        return false;
    }
    if (kg > currentGas + 0.05) {
        alert(`Not enough gas! You have ${currentGas.toFixed(2)} kg left.`);
        return false;
    }
    const today = new Date().toISOString().slice(0,10);
    // Check if we already have an entry for today – combine if same day
    const existing = usageHistory.find(e => e.date === today);
    if (existing) {
        existing.kg += kg;
        existing.desc += ' + ' + description;
    } else {
        usageHistory.push({ date: today, kg: kg, desc: description });
    }
    // Keep only last 30 entries (approx 30 days)
    if (usageHistory.length > 30) usageHistory = usageHistory.slice(-30);
    currentGas -= kg;
    if (currentGas < 0) currentGas = 0;
    updateUI();
    return true;
}

// Handle food button clicks
document.querySelectorAll('.food-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const food = btn.getAttribute('data-food');
        if (food === 'custom') {
            customTimePanel.style.display = 'block';
            return;
        }
        customTimePanel.style.display = 'none';
        const minutes = defaultTimes[food];
        if (!minutes) return;
        const kg = kgForMinutes(minutes);
        const desc = `${food} (${minutes} min)`;
        if (logUsage(kg, desc)) {
            alert(`Logged: ${desc} → used ${kg.toFixed(3)} kg`);
        }
    });
});

// Custom minutes from the panel
logCustomBtn.addEventListener('click', () => {
    const mins = parseFloat(customMinutes.value);
    if (isNaN(mins) || mins <= 0) {
        alert('Enter valid minutes');
        return;
    }
    const kg = kgForMinutes(mins);
    const desc = `Custom (${mins} min)`;
    if (logUsage(kg, desc)) {
        alert(`Logged: ${desc} → used ${kg.toFixed(3)} kg`);
        customMinutes.value = '';
        customTimePanel.style.display = 'none';
    }
});

// Direct minutes input
logDirectBtn.addEventListener('click', () => {
    const mins = parseFloat(directMinutes.value);
    if (isNaN(mins) || mins <= 0) {
        alert('Enter minutes (e.g., 30)');
        return;
    }
    const kg = kgForMinutes(mins);
    const desc = `Direct (${mins} min)`;
    if (logUsage(kg, desc)) {
        alert(`Logged: ${desc} → used ${kg.toFixed(3)} kg`);
        directMinutes.value = '';
    }
});

// New cylinder
resetBtn.addEventListener('click', () => {
    if (confirm('Replace with a new cylinder? This will reset gas to 14.2 kg. History will be cleared.')) {
        currentGas = FULL_CYLINDER;
        usageHistory = [];
        updateUI();
        alert('New cylinder installed! Start fresh.');
    }
});

// Initial load
loadData();