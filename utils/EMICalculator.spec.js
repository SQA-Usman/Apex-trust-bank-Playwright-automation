function calculateRawEMI(amount, interestRate, tenure) {
    const monthlyRate = interestRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, tenure);

    return (amount * monthlyRate * factor) / (factor - 1);
}

export function calculateExpectedEMI(amount, interestRate, tenure) {
    return Number(
        calculateRawEMI(amount, interestRate, tenure).toFixed(2)
    );
}

export function calculateTotalInterest(amount, interestRate, tenure) {
    const emi = calculateRawEMI(amount, interestRate, tenure);

    return Number(((emi * tenure) - amount).toFixed(2));
}