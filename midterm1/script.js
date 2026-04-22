function checkEvenOdd() {
            // Get user input
            let num = document.getElementById('numberInput').value;
            let resultElement = document.getElementById('result');

            // Check if input is empty
            if (num === "") {
                resultElement.innerHTML = "Please enter a number.";
                resultElement.className = "";
                return;
            }

            // Convert input to a number
            let number = parseInt(num);

            // Even/Odd check using if-else and modulus operator %
            if (number % 2 === 0) {
                resultElement.innerHTML = number + " is an Even number.";
                resultElement.className = "even";
            } else {
                resultElement.innerHTML = number + " is an Odd number.";
                resultElement.className = "odd";
            }
        }