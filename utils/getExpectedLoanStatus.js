export function getExpectedLoanStatus(annualIncome, requestedAmount) {
    return annualIncome >= 15000 && requestedAmount <= annualIncome * 3
        ? 'Under Review'
        : 'Rejected';
}