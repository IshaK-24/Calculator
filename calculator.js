const display = document.querySelector("#expression-display");
const resultDisplay = document.querySelector("#result-display");
const API_BASE_URL = "http://127.0.0.1:5001";

function addDigit(digit) {
    display.value = display.value === "0" ? digit : display.value + digit;
}

function addOperator(operator) {
    if (display.value === "") {
        return;
    }

    display.value += " " + operator + " ";
}

function clearDisplay() {
    display.value = "";
    resultDisplay.value = "";
}

async function submitCalculation() {
    try {
        const parts = display.value.trim().split(/\s+/);

        if (parts.length < 3 || parts.length % 2 === 0) {
            throw new Error("Enter an expression like 2 / 9 + 7 * 5");
        }

        for (let i = 0; i < parts.length; i++) {
            if (i % 2 === 0 && !Number.isFinite(Number(parts[i]))) {
                throw new Error("One of the numbers is invalid");
            }

            if (i % 2 === 1 && !["+", "-", "/", "*"].includes(parts[i])) {
                throw new Error("An operator is invalid");
            }
        }

        for (let i = 1; i < parts.length - 1;) {
            if (parts[i] === "*" || parts[i] === "/") {
                const answer = await calculateWithApi(
                    parts[i],
                    Number(parts[i - 1]),
                    Number(parts[i + 1])
                );

                parts.splice(i - 1, 3, String(answer));
                i = 1;
            } else {
                i += 2;
            }
        }

        let answer = Number(parts[0]);

        for (let i = 1; i < parts.length; i += 2) {
            answer = await calculateWithApi(
                parts[i],
                answer,
                Number(parts[i + 1])
            );
        }

        resultDisplay.value = answer;
    } catch (error) {
        resultDisplay.value = "Error";
        console.error("Calculation failed:", error);
    }
}

async function callCalculationApi(endpoint, first, second) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ first, second })
    });

    if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || await response.text());
    }

    return Number(await response.text());
}

async function calculateWithApi(operator, first, second) {
    switch (operator) {
        case "+":
            return callCalculationApi("/api/sumdigits", first, second);
        case "-":
            return callCalculationApi("/api/subtractdigits", first, second);
        case "/":
            return callCalculationApi("/api/dividedigits", first, second);
        case "*":
            return callCalculationApi("/api/multiplydigits", first, second);
        default:
            throw new Error("Unknown operator");
    }
}
