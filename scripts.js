// ===== FIND THE ELEMENTS =====
// Find every element the program uses, once, and store each one in a variable.

// Intro
const beginButton = document.getElementById("beginButton");
const intro = document.getElementById("intro");

// Step 1: name and salary
const nameInput = document.getElementById("nameInput");
const salaryInput = document.getElementById("salaryInput");
const detailsSubmit = document.getElementById("detailsSubmit");
const inputError = document.getElementById("inputError");

// Step 2: monthly expenses
const expensesPrompt = document.getElementById("expensesPrompt");
const foodInput = document.getElementById("foodInput");
const housingInput = document.getElementById("housingInput");
const billsInput = document.getElementById("billsInput");
const healthcareInput = document.getElementById("healthcareInput");
const transportationInput = document.getElementById("transportationInput");
const essentialsInput = document.getElementById("essentialsInput");
const expensesSubmit = document.getElementById("expensesSubmit");
const overBudgetMessage = document.getElementById("overBudgetMessage");
const successMessage = document.getElementById("successMessage");

// Step 3: emergency fund
const emergencyMessage = document.getElementById("emergencyMessage");
const emergencyInput = document.getElementById("emergencyInput");
const emergencySubmit = document.getElementById("emergencySubmit");

// Results
const formScreen = document.getElementById("formScreen");
const resultsScreen = document.getElementById("resultsScreen");
const budgetTable = document.getElementById("budgetTable");
const emergencyTable = document.getElementById("emergencyTable");
const breakdownButton = document.getElementById("breakdownButton");
const breakdownText = document.getElementById("breakdownText");
const copyButton = document.getElementById("copyButton");
const startOverButton = document.getElementById("startOverButton");

// Put the elements for each step in an array (a list) so we can loop over them
const beginning = [nameInput, salaryInput, detailsSubmit];
const monthlySection = [
  foodInput,
  housingInput,
  billsInput,
  healthcareInput,
  transportationInput,
  essentialsInput,
  expensesPrompt,
  expensesSubmit,
];
const emergencySection = [emergencySubmit, emergencyMessage, emergencyInput];

// ===== VALUES THAT CHANGE =====
// These are declared out here, not inside a function, because more than one
// function needs them. A variable declared inside a function only exists
// inside that function.

// The monthly salary
let budget = 0;
// The total of all six expenses
let monthlyExpenses = 0;
// Money for needs (50% of income), savings (20%) and wants (30%)
let needs = 0;
let savings = 0;
let wants = 0;
// The starting amount of each fund, before anything is taken out
let needsInitial = 0;
let savingsInitial = 0;
let wantsInitial = 0;
// The most the user can put in the emergency fund, as a whole number
let wholeSavings = 0;
// The amount the user puts in the emergency fund
let funds = 0;

// ===== BEGIN BUTTON =====

function handleBeginButtonClick() {
  // "hidden" is a class in budget.css that hides an element.
  // Loop over the array and show each element by removing that class.
  // beginning.length is the number of items in the array (3).
  for (let i = 0; i < beginning.length; i++) {
    beginning[i].classList.remove("hidden");
  }

  // Hide the "Begin" button and the intro message
  beginButton.classList.add("hidden");
  intro.classList.add("hidden");
}

// ===== FIRST SUBMIT BUTTON (name and salary) =====

function handleDetailsSubmitClick() {
  // Read the salary the user typed and turn it from text into a number
  budget = Number(salaryInput.value);

  // isNaN means "is Not a Number". Number("abc") gives NaN, so this
  // catches letters. budget <= 0 catches an empty box or a negative number.
  if (isNaN(budget) || budget <= 0) {
    // Show an error message
    inputError.textContent = "Please enter your monthly salary as a number.";
    inputError.classList.remove("hidden");
    // return stops this function here, so nothing below it runs
    return;
  }

  // If the code gets here, the salary passed the check above
  // (a bad salary would have hit "return" and stopped).
  // Hide the error message in case it was showing from an earlier try.
  inputError.classList.add("hidden");

  // Build the heading text using the user's name
  const person = `👤${nameInput.value}'s Monthly Budget`;
  // Put the heading on the page. textContent shows the text exactly as typed,
  // so anything the user types is treated as plain text, never as HTML
  document.getElementById("budgetHeading").textContent = person;

  // Show the income on the page
  document.getElementById("incomeValue").innerHTML = `💰${budget}`;

  // Split the budget into the three funds
  needs = budget * 0.5;
  savings = budget * 0.2;
  wants = budget * 0.3;

  // Remember the starting amounts so we can show them in the breakdown
  needsInitial = needs;
  savingsInitial = savings;
  wantsInitial = wants;

  // Hide the name box, salary box, and first Submit button
  for (let i = 0; i < beginning.length; i++) {
    beginning[i].classList.add("hidden");
  }

  // Show each expense element
  for (let i = 0; i < monthlySection.length; i++) {
    monthlySection[i].classList.remove("hidden");
  }
}

// ===== EXPENSES SUBMIT BUTTON =====

function handleExpensesSubmitClick() {
  // Read each expense the user typed and turn it from text into a number
  const food = Number(foodInput.value);
  const housing = Number(housingInput.value);
  const bills = Number(billsInput.value);
  const healthcare = Number(healthcareInput.value);
  const transportation = Number(transportationInput.value);
  const essentials = Number(essentialsInput.value);

  // Add up all six expenses
  const total =
    food + housing + bills + healthcare + transportation + essentials;

  // If any box had letters in it, that number is NaN, and adding NaN
  // to anything gives NaN. So checking the total catches every box.
  // An empty box becomes 0. That is allowed, because not every
  // expense applies to everyone.
  if (isNaN(total)) {
    // Show an error message
    inputError.textContent = "Please enter each expense as a number.";
    inputError.classList.remove("hidden");
    // Stop here, before any money is taken out of the needs fund
    return;
  }

  // The three funds add up to the whole budget, so expenses bigger than
  // the budget cannot be covered by any fund
  if (total > budget) {
    inputError.textContent =
      "Your expenses are more than your monthly income. Please check your numbers.";
    inputError.classList.remove("hidden");
    return;
  }

  // If the code gets here, the expenses passed both checks above
  // (bad expenses would have hit "return" and stopped).
  // Hide the error message in case it was showing from an earlier try.
  inputError.classList.add("hidden");

  // Save the total so the breakdown can use it later
  monthlyExpenses = total;

  // Take the total expenses out of the needs fund
  needs = needs - monthlyExpenses;

  // Show the total expenses on the page
  document.getElementById("expensesValue").innerHTML = `💰${monthlyExpenses}`;

  // If needs went below zero, the user spent more than their needs fund
  if (needs < 0) {
    // needs is a negative number, so multiply by -1 to get the
    // positive amount the user went over by
    const overBudget = needs * -1;

    // Take the extra amount out of the wants fund instead
    // (needs is negative here, so adding it makes wants smaller)
    wants = wants + needs;

    // The overage now comes out of wants, so the needs fund is
    // used up. Set it to 0 so the table does not show a negative number
    needs = 0;

    // Save the warning's current text so we can put it back later
    const savedText = overBudgetMessage.innerHTML;

    // If wants went below zero too, the overage was bigger than the wants fund
    if (wants < 0) {
      // Take what is left out of savings instead
      // (wants is negative here, so adding it makes savings smaller)
      savings = savings + wants;
      // The wants fund is used up too
      wants = 0;

      overBudgetMessage.innerHTML = `You are 💰${Math.floor(overBudget)} over budget. Your wants fund is used up, so the rest will be taken from your savings.`;
    } else {
      overBudgetMessage.innerHTML = `You are 💰${Math.floor(overBudget)} over budget. The overage will be reduced from your wants fund.`;
    }

    // Show the over-budget warning
    overBudgetMessage.classList.remove("hidden");

    // After 6 seconds (6000 milliseconds), put the old text back
    setTimeout(function () {
      overBudgetMessage.innerHTML = savedText;
    }, 6000);
  } else {
    // The user stayed within their needs fund

    // Show the encouragement message
    successMessage.classList.remove("hidden");

    // Save the message's current text so we can put it back later
    const savedText = successMessage.innerHTML;

    // Show the encouragement message
    successMessage.innerHTML = `You're doing great!`;

    // After 7 seconds (7000 milliseconds), put the old text back
    setTimeout(function () {
      successMessage.innerHTML = savedText;
    }, 7000);
  }

  // Hide all the expense elements
  for (let i = 0; i < monthlySection.length; i++) {
    monthlySection[i].classList.add("hidden");
  }

  // Make the form area taller to fit the next step
  formScreen.style.height = "80vh";

  // Show each emergency element
  for (let i = 0; i < emergencySection.length; i++) {
    emergencySection[i].classList.remove("hidden");
  }

  // Math.floor rounds a number down to a whole number (246.8 becomes 246).
  // Rounding down means the amount shown is never more than what is
  // really in savings.
  wholeSavings = Math.floor(savings);

  // Explain the emergency fund and how much the user can put in
  emergencyMessage.innerHTML = `Setting money aside into an emergency fund is one of the smartest things you can do for your future self. Right now you can invest up to 💰${wholeSavings} based on what your savings fund amounted to for this month's income value.`;
}

// ===== EMERGENCY FUND SUBMIT BUTTON =====

function handleEmergencySubmitClick() {
  // Hide the encouragement message
  successMessage.classList.add("hidden");

  // Read the emergency fund amount and turn it into a number
  funds = Number(emergencyInput.value);

  // If the user typed letters or a negative number
  if (isNaN(funds) || funds < 0) {
    // Tell them what a valid amount looks like
    emergencyMessage.innerHTML = `Please enter a number from 0 to 💰${wholeSavings}.`;
    // Clear the input box so they can try again
    emergencyInput.value = "";
    return;
  }

  // If the user tried to put in more than they have in savings
  if (funds > savings) {
    // Tell them it is too much, and remind them of the limit
    emergencyMessage.innerHTML = `That's too much. You can invest up to 💰${wholeSavings}.`;
    // Clear the input box so they can try again
    emergencyInput.value = "";
    return;
  }

  // The amount fits in savings

  // Show the emergency fund table
  emergencyTable.classList.remove("hidden");

  // Take the emergency fund amount out of savings
  savings = savings - funds;

  // Show the final amount for each fund in the table.
  // Math.floor drops the decimals so each amount is a whole number.
  document.getElementById("needsValue").innerHTML = `💰${Math.floor(needs)}`;
  document.getElementById("savingsValue").innerHTML = `💰${Math.floor(savings)}`;
  document.getElementById("wantsValue").innerHTML = `💰${Math.floor(wants)}`;
  document.getElementById("investedValue").innerHTML = `💰${funds}`;

  // Shrink the form area down to nothing and hide it
  formScreen.style.height = "0px";
  formScreen.classList.add("hidden");

  // Show the main budget table
  budgetTable.classList.remove("hidden");

  // Hide the emergency elements
  for (let i = 0; i < emergencySection.length; i++) {
    emergencySection[i].classList.add("hidden");
  }

  // Make the results fill the screen
  resultsScreen.style.height = "100vh";

  // Show the "Breakdown" button
  breakdownButton.classList.remove("hidden");
}

// ===== BREAKDOWN BUTTON =====

function handleBreakdownButtonClick() {
  // Let the results grow to fit the breakdown text
  resultsScreen.style.height = "auto";

  // Show the breakdown box
  breakdownText.classList.remove("hidden");

  // Write the full breakdown into the box.
  // <br> is the HTML tag for a line break.
  // Math.floor drops the decimals so each amount is a whole number.
  breakdownText.innerHTML = `Monthly Budget:<br>
      Monthly Income: 💰${budget}<br>
      Monthly Expenses = 💰${monthlyExpenses}<br><br>
      Needs Fund is 50% of your monthly budget and is reserved for monthly expenses.<br>
      Original value: 💰${Math.floor(needsInitial)}<br>
      Final value after monthly expenses are subtracted: 💰${Math.floor(needs)}<br><br>
      Savings Fund is 20% of your monthly income and is reserved for future investments. This is also where any emergency funds will be subtracted from.<br>
      Original value: 💰${Math.floor(savingsInitial)}<br>
      Final value after subtracting emergency fund value: 💰${Math.floor(savings)}<br><br>
      Wants Fund is 30% of your monthly income and is reserved for whatever use you would like! If your monthly expenses are higher than what is in your needs fund, the remaining amount will be subtracted from here.<br>
      Original value: 💰${Math.floor(wantsInitial)}<br>
      Final value after subtracting any possible overage: 💰${Math.floor(wants)}<br><br>
      Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times your monthly income to prepare yourself for any possible situations that could arise.<br>
      This month's investment: 💰${funds}<br>`;

  // Hide the "Breakdown" button now that the breakdown is showing
  breakdownButton.classList.add("hidden");

  // Show the "Copy Info" and "Start Over" buttons
  copyButton.classList.remove("hidden");
  startOverButton.classList.remove("hidden");
}

// ===== START OVER BUTTON =====

function handleStartOverButtonClick() {
  // Reload the page to reset everything
  window.location.reload();
}

// ===== COPY INFO BUTTON =====

function handleCopyButtonClick() {
  // Copy the breakdown text to the user's clipboard.
  // The text is a template literal (a string inside backticks).
  // Each ${...} puts the value of that variable into the text.
  navigator.clipboard.writeText(`Monthly Budget:\n
            Monthly Income: 💰${budget}\n
            Monthly Expenses = 💰${monthlyExpenses}\n\n
            Needs Fund is 50% of your monthly budget and is reserved for monthly expenses.\n
            Original value: 💰${Math.floor(needsInitial)}\n
            Final value after monthly expenses are subtracted: 💰${Math.floor(needs)}\n\n
            Savings Fund is 20% of your monthly income and is reserved for future investments. This is also where any emergency funds will be subtracted from.\n
            Original value: 💰${Math.floor(savingsInitial)}\n
            Final value after subtracting emergency fund value: 💰${Math.floor(savings)}\n\n 
            Wants Fund is 30% of your monthly income and is reserved for whatever use you would like! If your monthly expenses are higher than what is in your needs fund, this is where the remaining amount will be subtracted from.\n
            Original value: 💰${Math.floor(wantsInitial)}\n
            Final value after subtracting any possible overage: 💰${Math.floor(wants)}\n\n
            Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times your monthly income to prepare yourself for any possible situations that could arise.\n
            This month's investment: 💰${funds}`);
}

// ===== CONNECT THE BUTTONS TO THEIR FUNCTIONS =====
// Each line says: when this button is clicked, run this function.
// The function name has no () after it, because we are handing the function
// to the button to run later, not running it right now.

beginButton.addEventListener("click", handleBeginButtonClick);
detailsSubmit.addEventListener("click", handleDetailsSubmitClick);
expensesSubmit.addEventListener("click", handleExpensesSubmitClick);
emergencySubmit.addEventListener("click", handleEmergencySubmitClick);
breakdownButton.addEventListener("click", handleBreakdownButtonClick);
startOverButton.addEventListener("click", handleStartOverButtonClick);
copyButton.addEventListener("click", handleCopyButtonClick);
