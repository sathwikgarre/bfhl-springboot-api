const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());

// User details (modify with yours)
const FULL_NAME = "sathwik";
const DOB = "26112004";  // ddmmyyyy
const EMAIL = "sathwikchinnu4@gmail.com";
const ROLL_NUMBER ="22BCE9174";

app.post("/bfhl", (req, res) => {
  try {
    const inputArray = req.body.data;

    if (!Array.isArray(inputArray)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let evenNumbers = [];
    let oddNumbers = [];
    let alphabets = [];
    let specialChars = [];
    let sum = 0;
    let concatString = "";

    inputArray.forEach((item) => {
      // check if item is a number (string digits)
      if (/^-?\d+$/.test(item)) {
        let num = parseInt(item);
        sum += num;
        if (num % 2 === 0) {
          evenNumbers.push(item);
        } else {
          oddNumbers.push(item);
        }
      }
      // check if alphabet
      else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
      }
      // else special char
      else {
        specialChars.push(item);
      }
    });

    // concat string (reverse + alternating caps)
    let allAlphabets = inputArray.filter((x) => /^[a-zA-Z]+$/.test(x)).join("");
    let reversed = allAlphabets.split("").reverse().join("");
    let altCaps = reversed
      .split("")
      .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
      .join("");

    res.json({
      is_success: true,
      user_id: `${FULL_NAME.toLowerCase()}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: altCaps,
    });
  } catch (err) {
    res.status(500).json({ is_success: false, message: "Server error", error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
