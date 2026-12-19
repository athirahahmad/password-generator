// ======================================
// PASSWORD GENERATOR
// JavaScript Functionality
// ======================================


// Get HTML Elements

const passwordDisplay = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const errorMessage = document.getElementById("errorMessage");
const copyMessage = document.getElementById("copyMessage");


// Update Password Length

lengthSlider.addEventListener("input", function () {
    lengthValue.textContent = lengthSlider.value;
});


// Secure Random Number Generator

function secureRandom(max) {

    const limit = Math.floor(4294967296 / max) * max;
    const array = new Uint32Array(1);

    do {
        crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
}


// Generate Password

function generatePassword() {

    const length = Number(lengthSlider.value);

    // Get Character Options

    const lowercase = document.getElementById("lowercase").checked;
    const uppercase = document.getElementById("uppercase").checked;
    const numbers = document.getElementById("numbers").checked;
    const symbols = document.getElementById("symbols").checked;

    const repeating = document.getElementById("repeating").checked;
    const spaces = document.getElementById("spaces").checked;


    // Character Categories

    const categories = [];

    if (lowercase) {
        categories.push("abcdefghijklmnopqrstuvwxyz");
    }

    if (uppercase) {
        categories.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    }

    if (numbers) {
        categories.push("0123456789");
    }

    if (symbols) {
        categories.push("!@#$%^&*()_+-=[]{}|;:,.<>?");
    }


    // Validate Character Selection

    if (categories.length === 0) {

        errorMessage.textContent =
            "Please select at least one character type.";

        return;
    }

    if (length < categories.length) {

        errorMessage.textContent =
            "Password length must be at least the number of selected categories.";

        return;
    }


    // Combine Character Categories

    let allCharacters = categories.join("");

    if (spaces) {
        allCharacters += " ";
    }


    // Prevent Repeating Characters

    if (!repeating && length > new Set(allCharacters).size) {

        errorMessage.textContent =
            "Not enough unique characters for this password length.";

        return;
    }


    // Clear Previous Messages

    errorMessage.textContent = "";
    copyMessage.textContent = "";


    // Guarantee At Least One Character From Each Selected Category

    let passwordCharacters = [];

    categories.forEach(category => {

        const index = secureRandom(category.length);

        passwordCharacters.push(category[index]);

    });


    // Generate Remaining Characters

    while (passwordCharacters.length < length) {

        const index = secureRandom(allCharacters.length);

        const character = allCharacters[index];

        if (repeating || !passwordCharacters.includes(character)) {

            passwordCharacters.push(character);

        }

    }


    // Shuffle Password Characters

    for (let i = passwordCharacters.length - 1; i > 0; i--) {

        const j = secureRandom(i + 1);

        [passwordCharacters[i], passwordCharacters[j]] =
            [passwordCharacters[j], passwordCharacters[i]];

    }


    // Create Final Password

    const password = passwordCharacters.join("");


    // Display Password

    passwordDisplay.value = password;


    // Check Password Strength

    checkStrength(password, allCharacters.length);

}


// ======================================
// PASSWORD STRENGTH CHECKER
// ======================================

function checkStrength(password, poolSize) {

    const entropy = password.length * Math.log2(poolSize);

    let strength = "";
    let percentage = 0;
    let color = "";


    if (entropy < 40) {

        strength = "Weak";
        percentage = 25;
        color = "#ef4444";

    }

    else if (entropy < 60) {

        strength = "Moderate";
        percentage = 50;
        color = "#f59e0b";

    }

    else if (entropy < 80) {

        strength = "Strong";
        percentage = 75;
        color = "#2878cf";

    }

    else {

        strength = "Very Strong";
        percentage = 100;
        color = "#22a06b";

    }


    // Update Strength Indicator

    strengthBar.style.width = percentage + "%";

    strengthBar.style.background = color;

    strengthText.textContent =
        "Password strength: " + strength;

}


// ======================================
// COPY PASSWORD TO CLIPBOARD
// ======================================

copyBtn.addEventListener("click", async function () {

    const password = passwordDisplay.value;

    if (!password) {

        copyMessage.textContent =
            "Generate a password first.";

        return;
    }


    try {

        await navigator.clipboard.writeText(password);

        copyMessage.textContent =
            "Password copied successfully!";

    }

    catch (error) {

        copyMessage.textContent =
            "Unable to copy. Please copy manually.";

    }

});


// ======================================
// GENERATE PASSWORD BUTTON
// ======================================

generateBtn.addEventListener("click", generatePassword);


// ======================================
// GENERATE INITIAL PASSWORD
// ======================================

generatePassword();
