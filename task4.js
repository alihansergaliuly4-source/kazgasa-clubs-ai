// Task 1: HTML input, JavaScript function and onclick event
function showUsername() {
  const username = document.getElementById("username").value.trim();
  document.getElementById("usernameResult").textContent = username ? "Username: " + username : "Please enter a username.";
}

// Read a non-negative number; allow decimal comma or decimal point.
function readNumber(id) {
  const raw = document.getElementById(id).value.trim().replace(",", ".");
  if (raw === "" || !Number.isFinite(Number(raw)) || Number(raw) < 0) return null;
  return Number(raw);
}

// Task 2: Wages = hours * hourly rate
function calculateWages() {
  const hours = readNumber("hours2");
  const rate = readNumber("rate2");
  const output = document.getElementById("wagesResult");
  output.textContent = hours === null || rate === null ? "Enter valid non-negative numbers." : "Payment: " + (hours * rate).toFixed(2);
}

// Task 3: Fahrenheit = Celsius * 9 / 5 + 32
function convertTemperature() {
  const raw = document.getElementById("celsius").value.trim();
  const celsius = Number(raw);
  document.getElementById("temperatureResult").textContent = raw === "" || !Number.isFinite(celsius) ? "Enter a valid temperature." : "Fahrenheit: " + (celsius * 9 / 5 + 32).toFixed(2) + " °F";
}

// Task 4: 0-40 normal, 40-60 at 1.5x, above 60 at 2x
function calculateOvertime() {
  const hours = readNumber("hours4");
  const rate = readNumber("rate4");
  const output = document.getElementById("overtimeResult");
  if (hours === null || rate === null) { output.textContent = "Enter valid non-negative numbers."; return; }
  let pay;
  if (hours <= 40) {
    pay = hours * rate;
  } else if (hours <= 60) {
    pay = 40 * rate + (hours - 40) * rate * 1.5;
  } else {
    pay = 40 * rate + 20 * rate * 1.5 + (hours - 60) * rate * 2;
  }
  output.textContent = "Pay: " + pay.toFixed(2);
}

// Task 5: while loop for odd numbers 1, 3, ... 99
function sumOddNumbers() {
  let number = 1;
  let sum = 0;
  while (number <= 100) {
    sum += number;
    number += 2;
  }
  document.getElementById("oddResult").textContent = "Sum of odd numbers: " + sum;
}

// Task 6: for loop for even numbers 2, 4, ... 100
function sumEvenNumbers() {
  let sum = 0;
  for (let number = 2; number <= 100; number += 2) {
    sum += number;
  }
  document.getElementById("evenResult").textContent = "Sum of even numbers: " + sum;
}

// Task 7: Array maximum, minimum, average; show via alert()
function analyzeArray() {
  const input = document.getElementById("arrayInput").value;
  const parts = input.split(",").map(part => part.trim());
  if (parts.some(part => part === "" || !Number.isFinite(Number(part)))) {
    alert("Please enter valid numbers separated by commas.");
    return;
  }
  const numbers = parts.map(Number);
  const maximum = Math.max(...numbers);
  const minimum = Math.min(...numbers);
  const average = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
  const message = "Maximum: " + maximum + "\nMinimum: " + minimum + "\nAverage: " + average.toFixed(2);
  alert(message);
  document.getElementById("arrayResult").textContent = message.replaceAll("\n", " | ");
}

// Task 8: split each line, add only unseen words, then sort.
function sortUniqueWords() {
  const lines = [
    "But soft what light through yonder window breaks",
    "It is the east and Juliet is the sun",
    "Arise fair sun and kill the envious moon",
    "Who is already sick and pale with grief"
  ];
  const uniqueWords = [];
  for (const line of lines) {
    const words = line.split(" ");
    for (const word of words) {
      const normalized = word.toLowerCase();
      if (!uniqueWords.includes(normalized)) uniqueWords.push(normalized);
    }
  }
  uniqueWords.sort();
  document.getElementById("wordsResult").textContent = "[" + uniqueWords.map(word => "'" + word + "'").join(", ") + "]";
}
