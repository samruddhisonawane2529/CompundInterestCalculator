document.getElementById('calculate-btn').addEventListener('click', function() {
    // 1. Grab values from the HTML inputs
    const P = parseFloat(document.getElementById('principal').value);
    const userRate = parseFloat(document.getElementById('rate').value);
    const n = parseInt(document.getElementById('frequency').value);
    const t = parseFloat(document.getElementById('years').value);

    // Validate inputs
    if (isNaN(P) || isNaN(userRate) || isNaN(t) || P <= 0 || userRate < 0 || t <= 0) {
        document.getElementById('output-text').innerText = "Please enter valid positive numbers.";
        return;
    }

    // 2. Convert percentage rate to decimal (e.g., 5% becomes 0.05)
    const r = userRate / 100;

    // 3. Apply the Compound Interest Formula: A = P * (1 + r/n)^(n*t)
    const A = P * Math.pow((1 + (r / n)), (n * t));

    // 4. Round the result to a clean integer (or use .toFixed(2) for decimals)
    const finalAmount = Math.round(A);

    // 5. Display the result in your requested sample output format
    document.getElementById('output-text').innerText = `The compound Interest after ${t} years is ${finalAmount}`;
});