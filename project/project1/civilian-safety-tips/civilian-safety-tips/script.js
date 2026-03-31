// Variables & functions - beginner level
const tipBtn = document.getElementById('getTipBtn');
const dangerSelect = document.getElementById('dangerType');
const tipDisplay = document.getElementById('tipDisplay');

// Function to get safety tip based on danger type
function getSafetyTip(danger) {
    let tip = '';

    if (danger === 'bombing') {
        tip = `
        <ol>
            <li>Get down immediately – Lie flat on the ground.</li>
            <li>Protect your head and neck.</li>
            <li>Stay away from windows and glass.</li>
            <li>Move to a basement or reinforced room.</li>
            <li>Avoid open areas.</li>
            <li>Stay in inner rooms without windows.</li>
            <li>Use solid objects as cover.</li>
            <li>Stay calm and do not panic.</li>
            <li>Wait before moving due to possible second blasts.</li>
            <li>Follow official alerts and instructions.</li>
        </ol>`;
    } 
    
    else if (danger === 'gunfire') {
        tip = `
        <ol>
            <li>Drop to the ground immediately.</li>
            <li>Stay as low as possible.</li>
            <li>Crawl to safe cover.</li>
            <li>Use concrete walls for protection.</li>
            <li>Hide behind car engines if outside.</li>
            <li>Avoid open spaces.</li>
            <li>Do not run in panic.</li>
            <li>Stay silent and alert.</li>
            <li>Wait until shooting stops.</li>
            <li>Follow police or authority instructions.</li>
        </ol>`;
    } 
    
    else if (danger === 'curfew') {
        tip = `
        <ol>
            <li>Stay indoors at all times.</li>
            <li>Do not step outside unnecessarily.</li>
            <li>Keep lights dim or off.</li>
            <li>Avoid windows and balconies.</li>
            <li>Lock all doors securely.</li>
            <li>Keep emergency contacts ready.</li>
            <li>Stay updated with official news.</li>
            <li>Avoid spreading rumors.</li>
            <li>Keep essential supplies nearby.</li>
            <li>Follow government instructions strictly.</li>
        </ol>`;
    } 
    
    else if (danger === 'chemical') {
        tip = `
        <ol>
            <li>Cover nose and mouth with a wet cloth.</li>
            <li>Seal all windows and doors.</li>
            <li>Turn off fans and ventilation.</li>
            <li>Stay indoors immediately.</li>
            <li>Move to higher floors if possible.</li>
            <li>Avoid touching unknown substances.</li>
            <li>Wash exposed skin with clean water.</li>
            <li>Wear protective clothing if available.</li>
            <li>Listen to emergency broadcasts.</li>
            <li>Seek medical help if symptoms appear.</li>
        </ol>`;
    } 
    
    else {
        tip = `
        <ol>
            <li>Stay alert at all times.</li>
            <li>Be aware of surroundings.</li>
            <li>Follow official alerts.</li>
            <li>Keep emergency contacts ready.</li>
            <li>Avoid panic situations.</li>
            <li>Stay in safe locations.</li>
            <li>Help others if safe to do so.</li>
            <li>Keep basic supplies ready.</li>
            <li>Stay informed via news.</li>
            <li>Act responsibly and calmly.</li>
        </ol>`;
    }

    return tip;
}

// Event listener
tipBtn.addEventListener('click', function() {
    const selectedDanger = dangerSelect.value;
    const tipMessage = getSafetyTip(selectedDanger);
    tipDisplay.innerHTML = `<strong>Safety Tip:</strong><br>${tipMessage}`;
});