function calculateSquare(number, callback) {
    let result = number * number;
    callback(result);
}

function displayResult(value) {
    console.log("The square is: " + value);
}

calculateSquare(6, displayResult);