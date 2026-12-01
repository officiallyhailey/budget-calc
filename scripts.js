// ===== BEGIN BUTTON =====

// Find the "Begin" button on the page and store it in a variable
const beginButton = document.getElementById("beginButton");

// When the "Begin" button is clicked, run the handleBeginButtonClick function
beginButton.addEventListener("click", function handleBeginButtonClick() {
  // ----- Find the elements for the first step -----

  // Find the name input box
  const nameInput = document.getElementById("nameInput");
  // Find the first "Submit" button
  const detailsSubmit = document.getElementById("detailsSubmit");
  // Find the monthly salary input box
  const salaryInput = document.getElementById("salaryInput");
  // Put those three elements in an array (a list) so we can loop over them
  const beginning = [nameInput, salaryInput, detailsSubmit];

  // "hidden" is a class in budget.css that hides an element.
  // Loop over the array and show each element by removing that class
  for (let i = 0; i < 3; i++) {
    beginning[i].classList.remove("hidden");
  }

  // ----- Variables that will change as the user fills in the budget -----

  // The heading text with the user's name (filled in later)
  let person = "";
  // Money for needs (50% of income)
  let needs = 0;
  // Money for savings (20% of income)
  let savings = 0;
  // Money for wants (30% of income)
  let wants = 0;

  // Find the "Begin" button again and hide it
  const beginButton = document.getElementById("beginButton");
  beginButton.classList.add("hidden");

  // Find the intro message and hide it
  const intro = document.getElementById("intro");
  intro.classList.add("hidden");

  // ===== FIRST SUBMIT BUTTON (name and salary) =====

  // When the first "Submit" button is clicked, run the handleDetailsSubmitClick function
  detailsSubmit.addEventListener("click", function handleDetailsSubmitClick() {
    // Read what the user typed in the name box
    const name = nameInput.value;
    // Build the heading text using the user's name
    person = `👤${name}'s Monthly Budget`;
    // Put the heading on the page. textContent shows the text exactly as typed,
    // so anything the user types is treated as plain text, never as HTML
    document.getElementById("budgetHeading").textContent = person;

    // Read the salary the user typed and turn it from text into a number
    const budget = Number(salaryInput.value);

    // Find the error message box
    const inputError = document.getElementById("inputError");

    // isNaN means "is Not a Number". Number("abc") gives NaN, so this
    // catches letters. budget <= 0 catches an empty box or a negative number.
    if (isNaN(budget) || budget <= 0) {
      // Show an error message
      inputError.textContent = "Please enter your monthly salary as a number.";
      inputError.classList.remove("hidden");
      // return stops this function here, so nothing below it runs
      return;
    }

    // The salary is fine, so hide the error message in case it was showing
    inputError.classList.add("hidden");

    // Show the income on the page
    document.getElementById("incomeValue").innerHTML = `💰${budget}`;

    // Needs is 50% of the budget
    needs = budget * 0.5;
    // Remember the starting needs amount so we can show it in the breakdown
    const needsInitial = Number(salaryInput.value) * 0.5;
    // Savings is 20% of the budget
    savings = budget * 0.2;
    // Remember the starting savings amount
    const savingsInitial = Number(salaryInput.value) * 0.2;
    // Wants is 30% of the budget
    wants = budget * 0.3;
    // Remember the starting wants amount
    const wantsInitial = Number(salaryInput.value) * 0.3;

    // Hide the name box, salary box, and first Submit button
    for (let i = 0; i < 3; i++) {
      beginning[i].classList.add("hidden");
    }

    // ----- Find the elements for the monthly expenses step -----

    // The "Submit" button for monthly expenses
    const expensesSubmit = document.getElementById("expensesSubmit");
    // The message that asks the user to fill in their expenses
    const expensesPrompt = document.getElementById("expensesPrompt");
    // One input box for each type of expense
    const foodInput = document.getElementById("foodInput");
    const housingInput = document.getElementById("housingInput");
    const billsInput = document.getElementById("billsInput");
    const healthcareInput = document.getElementById("healthcareInput");
    const transportationInput = document.getElementById("transportationInput");
    const essentialsInput = document.getElementById("essentialsInput");

    // Put all eight expense elements in a list so we can loop over them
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

    // Show each expense element by removing the "hidden" class
    for (let i = 0; i < 8; i++) {
      monthlySection[i].classList.remove("hidden");
    }

    // ===== EXPENSES SUBMIT BUTTON =====

    // When the expenses "Submit" button is clicked, run the handleExpensesSubmitClick function
    expensesSubmit.addEventListener("click", function handleExpensesSubmitClick() {
      // Find the expenses message and make sure it is showing
      const expensesPrompt = document.getElementById("expensesPrompt");
      expensesPrompt.classList.remove("hidden");

      // Read each expense the user typed and turn it from text into a number
      const food = Number(foodInput.value);
      const housing = Number(housingInput.value);
      const bills = Number(billsInput.value);
      const healthcare = Number(healthcareInput.value);
      const transportation = Number(transportationInput.value);
      const essentials = Number(essentialsInput.value);

      // Add up all six expenses
      const monthlyExpenses =
        food + housing + bills + healthcare + transportation + essentials;

      // If any box had letters in it, that number is NaN, and adding NaN
      // to anything gives NaN. So checking the total catches every box.
      // An empty box becomes 0. That is allowed, because not every
      // expense applies to everyone.
      if (isNaN(monthlyExpenses)) {
        // Show an error message
        inputError.textContent = "Please enter each expense as a number.";
        inputError.classList.remove("hidden");
        // Stop here, before any money is taken out of the needs fund
        return;
      }

      // The expenses are fine, so hide the error message in case it was showing
      inputError.classList.add("hidden");

      // Take the total expenses out of the needs fund
      needs = needs - monthlyExpenses;

      // Show the total expenses on the page
      document.getElementById("expensesValue").innerHTML =
        `💰${monthlyExpenses}`;

      // If needs went below zero, the user spent more than their needs fund
      if (needs < 0) {
        // Take the extra amount out of the wants fund instead
        // (needs is negative here, so adding it makes wants smaller)
        wants = wants + needs;

        // Find the over-budget warning and show it
        const overBudgetMessage = document.getElementById("overBudgetMessage");
        overBudgetMessage.classList.remove("hidden");

        // Save the warning's current text so we can put it back later
        const savedText = overBudgetMessage.innerHTML;

        // needs is a negative number, so multiply by -1 to get the
        // positive amount the user went over by
        const overBudget = needs * -1;

        // The overage now comes out of wants, so the needs fund is
        // used up. Set it to 0 so the table does not show a negative number
        needs = 0;

        // Show the over-budget message
        overBudgetMessage.innerHTML = `You are 💰${overBudget} over budget. The overage will be reduced from your wants fund.`;

        // After 6 seconds (6000 milliseconds), put the old text back
        setTimeout(function () {
          overBudgetMessage.innerHTML = savedText;
        }, 6000);

        // Hide all eight expense elements
        for (let i = 0; i < 8; i++) {
          monthlySection[i].classList.add("hidden");
        }
      } else {
        // The user stayed within their needs fund

        // Find the encouragement message and show it
        const successMessage = document.getElementById("successMessage");
        successMessage.classList.remove("hidden");

        // Save the message's current text so we can put it back later
        const savedText = successMessage.innerHTML;

        // Show the encouragement message
        successMessage.innerHTML = `You're doing great!`;

        // After 7 seconds (7000 milliseconds), put the old text back
        setTimeout(function () {
          successMessage.innerHTML = savedText;
        }, 7000);

        // Hide all eight expense elements
        for (let i = 0; i < 8; i++) {
          monthlySection[i].classList.add("hidden");
        }
      }

      // Make the fields area taller to fit the next step
      document.getElementById("formScreen").style.height = "80vh";

      // ----- Find the elements for the emergency fund step -----

      // The "Submit" button for the emergency fund
      const emergencySubmit = document.getElementById("emergencySubmit");
      // The message that explains the emergency fund
      const emergencyMessage = document.getElementById("emergencyMessage");
      // The input box for the emergency fund amount
      const emergencyInput = document.getElementById("emergencyInput");

      // Put the three emergency elements in a list so we can loop over them
      const emergencySection = [
        emergencySubmit,
        emergencyMessage,
        emergencyInput,
      ];

      // Show each emergency element by removing the "hidden" class
      for (let i = 0; i < 3; i++) {
        emergencySection[i].classList.remove("hidden");
      }

      // Math.floor rounds a number down to a whole number (246.8 becomes 246).
      // Rounding down means the amount shown is never more than what is
      // really in savings.
      const wholeSavings = Math.floor(savings);

      // Explain the emergency fund and how much the user can put in
      emergencyMessage.innerHTML = `Setting money aside into an emergency fund is one of the smartest things you can do for your future self. Right now you can invest up to 💰${wholeSavings} based on what your savings fund amounted to for this month's income value.`;

      // ===== EMERGENCY FUND SUBMIT BUTTON =====

      // When the emergency "Submit" button is clicked, run the handleEmergencySubmitClick function
      emergencySubmit.addEventListener("click", function handleEmergencySubmitClick() {
        // Find the encouragement message and hide it
        const successMessage = document.getElementById("successMessage");
        successMessage.classList.add("hidden");

        // Read the emergency fund amount and turn it into a number
        const funds = Number(emergencyInput.value);

        // If the user typed letters or a negative number
        if (isNaN(funds) || funds < 0) {
          // Tell them what a valid amount looks like
          emergencyMessage.innerHTML = `Please enter a number from 0 to 💰${wholeSavings}.`;
          // Clear the input box so they can try again
          emergencyInput.value = "";
        } else if (funds > savings) {
          // The user tried to put in more than they have in savings.
          // Tell them it is too much, and remind them of the limit.
          emergencyMessage.innerHTML = `That's too much. You can invest up to 💰${wholeSavings}.`;
          // Clear the input box so they can try again
          emergencyInput.value = "";
        } else {
          // The amount fits in savings

          // Find the emergency fund table and show it
          const emergencyTable = document.getElementById("emergencyTable");
          emergencyTable.classList.remove("hidden");

          // Take the emergency fund amount out of savings
          savings = savings - funds;

          // Show the final amount for each fund in the table
          document.getElementById("needsValue").innerHTML = `💰${needs}`;
          document.getElementById("savingsValue").innerHTML = `💰${savings}`;
          document.getElementById("wantsValue").innerHTML = `💰${wants}`;
          document.getElementById("investedValue").innerHTML = `💰${funds}`;

          // Shrink the fields area down to nothing
          document.getElementById("formScreen").style.height = "0px";
          // Find the fields area and hide it
          const formScreen = document.getElementById("formScreen");
          formScreen.classList.add("hidden");

          // Find the main budget table and show it
          const budgetTable = document.getElementById("budgetTable");
          budgetTable.classList.remove("hidden");

          // Hide the three emergency elements
          for (let i = 0; i < 3; i++) {
            emergencySection[i].classList.add("hidden");
          }

          // Make the budget table fill the screen
          document.getElementById("resultsScreen").style.height = "100vh";

          // Find the "Breakdown" button and show it
          const breakdownButton = document.getElementById("breakdownButton");
          breakdownButton.classList.remove("hidden");

          // ===== BREAKDOWN BUTTON =====

          // When the "Breakdown" button is clicked, run the handleBreakdownButtonClick function
          breakdownButton.addEventListener("click", function handleBreakdownButtonClick() {
            // Let the budget table grow to fit the breakdown text
            document.getElementById("resultsScreen").style.height = "auto";

            // Find the breakdown box and show it
            const breakdownText = document.getElementById("breakdownText");
            breakdownText.classList.remove("hidden");

            // Write the full breakdown into the box.
            // <br> is the HTML tag for a line break.
            breakdownText.innerHTML = `Monthly Budget:<br>
      Monthly Income: 💰${budget}<br>
      Monthly Expenses = 💰${monthlyExpenses}<br><br>
      Needs Fund is 50% of your monthly budget and is reserved for monthly expenses.<br>
      Original value: 💰${needsInitial}<br>
      Final value after monthly expenses are subtracted: 💰${needs}<br><br>
      Savings Fund is 20% of your monthly income and is reserved for future investments. This is also where any emergency funds will be subtracted from.<br>
      Original value: 💰${savingsInitial}<br>
      Final value after subtracting emergency fund value: 💰${savings}<br><br>
      Wants Fund is 30% of your monthly income and is reserved for whatever use you would like! If your monthly expenses are higher than what is in your needs fund, the remaining amount will be subtracted from here.<br>
      Original value: 💰${wantsInitial}<br>
      Final value after subtracting any possible overage: 💰${wants}<br><br>
      Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times your monthly income to prepare yourself for any possible situations that could arise.<br>
      This month's investment: 💰${funds}<br>`;

            // Hide the "Breakdown" button now that the breakdown is showing
            breakdownButton.classList.add("hidden");

            // Find the "Copy Info" button and show it
            const copyButton = document.getElementById("copyButton");
            copyButton.classList.remove("hidden");

            // Find the "Start Over" button and show it
            const startOverButton = document.getElementById("startOverButton");
            startOverButton.classList.remove("hidden");

            // ===== START OVER BUTTON =====

            // When "Start Over" is clicked, reload the page to reset everything
            startOverButton.addEventListener("click", function handleStartOverButtonClick() {
              window.location.reload();
            });

            // ===== COPY INFO BUTTON =====

            // When "Copy Info" is clicked, run the handleCopyButtonClick function
            copyButton.addEventListener("click", function handleCopyButtonClick() {
              // Copy the breakdown text to the user's clipboard.
              // The text is a template literal (a string inside backticks).
              // Each ${...} puts the value of that variable into the text.
              navigator.clipboard.writeText(`Monthly Budget:\n
            Monthly Income: 💰${budget}\n
            Monthly Expenses = 💰${monthlyExpenses}\n\n
            Needs Fund is 50% of your monthly budget and is reserved for monthly expenses.\n
            Original value: 💰${needsInitial}\n
            Final value after monthly expenses are subtracted: 💰${needs}\n\n
            Savings Fund is 20% of your monthly income and is reserved for future investments. This is also where any emergency funds will be subtracted from.\n
            Original value: 💰${savingsInitial}\n
            Final value after subtracting emergency fund value: 💰${savings}\n\n 
            Wants Fund is 30% of your monthly income and is reserved for whatever use you would like! If your monthly expenses are higher than what is in your needs fund, this is where the remaining amount will be subtracted from.\n
            Original value: 💰${wantsInitial}\n
            Final value after subtracting any possible overage: 💰${wants}\n\n
            Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times your monthly income to prepare yourself for any possible situations that could arise.\n
            This month's investment: 💰${funds}`);
            });
          });
        }
      });
    });
  });
});
