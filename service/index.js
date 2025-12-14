module.exports = async function (context, req) {
    context.log('JavaScript HTTP trigger function processed a currency conversion request.');


    const amount = parseFloat(req.body?.amount || req.query?.amount);
    const fromCurrency = (req.body?.from || req.query?.from)?.toUpperCase();
    const toCurrency = (req.body?.to || req.query?.to)?.toUpperCase();

    const exchangeRates = { USD: 1, GBP: 0.78, EUR: 0.92, INR: 83.0, AUD: 1.52 };


    if (!isNaN(amount) && exchangeRates[fromCurrency] && exchangeRates[toCurrency]) {
        const amountInUSD = amount / exchangeRates[fromCurrency];
        const convertedAmount = amountInUSD * exchangeRates[toCurrency];

        context.res = {
            status: 200,
            headers: { "Content-Type": "application/json" },
            body: { result: convertedAmount.toFixed(2) } // 
        };
    } else {
        context.res = {
            status: 400,
            headers: { "Content-Type": "application/json" },
            body: { 
                error: "Invalid input. Example: { \"amount\": 100, \"from\": \"USD\", \"to\": \"GBP\" }" 
            }
        };
    }
};
