// ===== BEGIN BUTTON =====

// Find the "Begin" button on the page and store it in a variable
const buttonStart = document.getElementById("start");

// When the "Begin" button is clicked, run the startBudget function
buttonStart.addEventListener("click", function startBudget() {
  // ----- Find the elements for the first step -----

  // Find the name input box
  const nameInput = document.getElementById("name");
  // Find the first "Submit" button
  const buttonBegin = document.getElementById("begin");
  // Find the monthly salary input box
  const budgetInput = document.getElementById("salary");
  // Put those three elements in a list so we can loop over them
  const beginning = [nameInput, budgetInput, buttonBegin];

  // Loop over the list and show each element by removing the "hidden1" class
  for (let i = 0; i < 3; i++) {
    beginning[i].classList.remove("hidden1");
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
  const buttonStart = document.getElementById("start");
  buttonStart.classList.add("hidden1");

  // Find the intro message and hide it
  const intro = document.getElementById("intro");
  intro.classList.add("hidden1");

  // ===== FIRST SUBMIT BUTTON (name and salary) =====

  // When the first "Submit" button is clicked, run the myBudget function
  buttonBegin.addEventListener("click", function myBudget() {
    // Read what the user typed in the name box
    const name = nameInput.value;
    // Build the heading text using the user's name
    person = `👤${name}'s Monthly Budget`;
    // Put the heading on the page. textContent shows the text exactly as typed,
    // so anything the user types is treated as plain text, never as HTML
    document.getElementById("person").textContent = person;

    // Read the salary the user typed and turn it from text into a number
    const budget = Number(budgetInput.value);
    // Show the income on the page
    document.getElementById("income").innerHTML = `💰${budget}`;

    // Needs is 50% of the budget
    needs = budget * 0.5;
    // Remember the starting needs amount so we can show it in the breakdown
    const needsInitial = Number(budgetInput.value) * 0.5;
    // Savings is 20% of the budget
    savings = budget * 0.2;
    // Remember the starting savings amount
    const savingsInitial = Number(budgetInput.value) * 0.2;
    // Wants is 30% of the budget
    wants = budget * 0.3;
    // Remember the starting wants amount
    const wantsInitial = Number(budgetInput.value) * 0.3;

    // Hide the name box, salary box, and first Submit button
    for (let i = 0; i < 3; i++) {
      beginning[i].classList.add("hidden1");
    }

    // ----- Find the elements for the monthly expenses step -----

    // The "Submit" button for monthly expenses
    const submitNeeds = document.getElementById("submitNeed");
    // The message that asks the user to fill in their expenses
    const monthly = document.getElementById("monthly");
    // One input box for each type of expense
    const foodInput = document.getElementById("food");
    const housingInput = document.getElementById("housing");
    const expensesInput = document.getElementById("bills");
    const healthcareInput = document.getElementById("healthcare");
    const transportationInput = document.getElementById("transportation");
    const essentialsInput = document.getElementById("essentials");

    // Put all eight expense elements in a list so we can loop over them
    const monthlySection = [
      foodInput,
      housingInput,
      expensesInput,
      healthcareInput,
      transportationInput,
      essentialsInput,
      monthly,
      submitNeeds,
    ];

    // Show each expense element by removing the "hidden1" class
    for (let i = 0; i < 8; i++) {
      monthlySection[i].classList.remove("hidden1");
    }

    // ===== EXPENSES SUBMIT BUTTON =====

    // When the expenses "Submit" button is clicked, run the submitNeed function
    submitNeeds.addEventListener("click", function submitNeed() {
      // Find the expenses message and make sure it is showing
      const monthly = document.getElementById("monthly");
      monthly.classList.remove("hidden1");

      // Read each expense the user typed and turn it from text into a number
      const food = Number(foodInput.value);
      const housing = Number(housingInput.value);
      const expenses = Number(expensesInput.value);
      const healthcare = Number(healthcareInput.value);
      const transportation = Number(transportationInput.value);
      const essentials = Number(essentialsInput.value);

      // Add up all six expenses
      const monthlyExpenses =
        food + housing + expenses + healthcare + transportation + essentials;

      // Take the total expenses out of the needs fund
      needs = needs - monthlyExpenses;

      // Show the total expenses on the page
      document.getElementById("monthlyExpenses").innerHTML =
        `💰${monthlyExpenses}`;

      // If needs went below zero, the user spent more than their needs fund
      if (needs < 0) {
        // Take the extra amount out of the wants fund instead
        // (needs is negative here, so adding it makes wants smaller)
        wants = wants + needs;

        // Find the over-budget warning and show it
        const warning = document.getElementById("warning2");
        warning.classList.remove("hidden1");

        // Save the warning's current text so we can put it back later
        const needsMessage = warning.innerHTML;

        // needs is a negative number, so multiply by -1 to get the
        // positive amount the user went over by
        const overBudget = needs * -1;

        // Show the over-budget message
        warning.innerHTML = `You are 💰${overBudget} over budget. The overage will be reduced from your wants fund.`;

        // After 6 seconds (6000 milliseconds), put the old text back
        setTimeout(function () {
          warning.innerHTML = needsMessage;
        }, 6000);

        // Hide all eight expense elements
        for (let i = 0; i < 8; i++) {
          monthlySection[i].classList.add("hidden1");
        }
      } else {
        // The user stayed within their needs fund

        // Find the encouragement message and show it
        const warning = document.getElementById("warning");
        warning.classList.remove("hidden1");

        // Save the message's current text so we can put it back later
        const needsMessage = warning.innerHTML;

        // Show the encouragement message
        warning.innerHTML = `You're doing great!`;

        // After 7 seconds (7000 milliseconds), put the old text back
        setTimeout(function () {
          warning.innerHTML = needsMessage;
        }, 7000);

        // Hide all eight expense elements
        for (let i = 0; i < 8; i++) {
          monthlySection[i].classList.add("hidden1");
        }
      }

      // Make the fields area taller to fit the next step
      document.getElementById("fields").style.height = "80vh";

      // ----- Find the elements for the emergency fund step -----

      // The "Submit" button for the emergency fund
      const emergencyButton = document.getElementById("emergency");
      // The message that explains the emergency fund
      const emergencyMessage = document.getElementById("conclusion");
      // The input box for the emergency fund amount
      const emergencyInput = document.getElementById("emergencyInput");

      // Put the three emergency elements in a list so we can loop over them
      const emergencySection = [
        emergencyButton,
        emergencyMessage,
        emergencyInput,
      ];

      // Show each emergency element by removing the "hidden1" class
      for (let i = 0; i < 3; i++) {
        emergencySection[i].classList.remove("hidden1");
      }

      // Math.floor rounds a number DOWN to a whole number (246.8 becomes 246).
      // We round down, not up, so we never offer more money than is in savings.
      const wholeSavings = Math.floor(savings);

      // Explain the emergency fund and how much the user can put in
      emergencyMessage.innerHTML = `Setting money aside into an emergency fund is one of the smartest things you can do for your future self. Right now you can invest up to 💰${wholeSavings} based on what your savings fund amounted to for this months income value.`;

      // ===== EMERGENCY FUND SUBMIT BUTTON =====

      // When the emergency "Submit" button is clicked, run the emergencyFund function
      emergencyButton.addEventListener("click", function emergencyFund() {
        // Find the encouragement message and hide it
        const needsMessage = document.getElementById("warning");
        needsMessage.classList.add("hidden1");

        // Read the emergency fund amount and turn it into a number
        const funds = Number(emergencyInput.value);

        // If the user tries to put in more than they have in savings
        if (funds > savings) {
          // Tell them the amount is too much
          const emergencyMessage = document.getElementById("conclusion");
          emergencyMessage.innerHTML = "Thats too much. Try a smaller amount.";
          // Clear the input box so they can try again
          emergencyInput.value = "";
        } else {
          // The amount fits in savings

          // Find the emergency fund table and show it
          const emergencyTable = document.getElementById("table3");
          emergencyTable.classList.remove("hidden1");

          // Take the emergency fund amount out of savings
          savings = savings - funds;

          // Show the final amount for each fund in the table
          document.getElementById("needs").innerHTML = `💰${needs}`;
          document.getElementById("savings").innerHTML = `💰${savings}`;
          document.getElementById("wants").innerHTML = `💰${wants}`;
          document.getElementById("funds").innerHTML = `💰${funds}`;

          // Shrink the fields area down to nothing
          document.getElementById("fields").style.height = "0px";
          // Find the fields area and hide it
          const fields = document.getElementById("fields");
          fields.classList.add("hidden1");

          // Find the main budget table and show it
          const table1 = document.getElementById("table1");
          table1.classList.remove("hidden1");

          // Hide the three emergency elements
          for (let i = 0; i < 3; i++) {
            emergencySection[i].classList.add("hidden1");
          }

          // Make the budget table fill the screen
          document.getElementById("budgetTable").style.height = "100vh";

          // Find the "Breakdown" button and show it
          const breakdownButton = document.getElementById("breakdownList");
          breakdownButton.classList.remove("hidden1");

          // ===== BREAKDOWN BUTTON =====

          // When the "Breakdown" button is clicked, run the revealBreakdown function
          breakdownButton.addEventListener("click", function revealBreakdown() {
            // Let the budget table grow to fit the breakdown text
            document.getElementById("budgetTable").style.height = "auto";

            // Find the breakdown box and show it
            const breakdown = document.getElementById("breakdown");
            breakdown.classList.remove("hidden1");

            // Write the full breakdown into the box.
            // <br> is the HTML tag for a line break.
            breakdown.innerHTML = `Monthly Budget:<br>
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
      Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times you're monthly income to prepare yourself for any possible situations that could arise.<br>
      This months investment: 💰${funds}<br>`;

            // Hide the "Breakdown" button now that the breakdown is showing
            breakdownButton.classList.add("hidden1");

            // Find the "Copy Info" button and show it
            const clipboard = document.getElementById("clipboard");
            clipboard.classList.remove("hidden1");

            // Find the "Start Over" button and show it
            const startOver = document.getElementById("startOver");
            startOver.classList.remove("hidden1");

            // ===== START OVER BUTTON =====

            // When "Start Over" is clicked, reload the page to reset everything
            startOver.addEventListener("click", function refreshPage() {
              window.location.reload();
            });

            // ===== COPY INFO BUTTON =====

            // When "Copy Info" is clicked, run the copyBreakdown function
            clipboard.addEventListener("click", function copyBreakdown() {
              // Copy the breakdown text to the user's clipboard.
              // The text is one template literal (inside backticks), so
              // ${...} drops each value straight into the text.
              navigator.clipboard.writeText(`Monthly Budget:\n
            Monthly Income: 💰${budget}\n
            Monthly Expenses = 💰${monthlyExpenses}\n\n
            Needs Fund is 50% of your monthly budget and is reserved for monthly expenses.\n
            Original value: 💰${needsInitial}\n
            Final value after monthly expenses are subtracted: 💰${needs}\n\n
            Savings Fund is 20% of your monthly income and is reserved for future investments This is also where any emergency funds will be subtracted from.\n
            Original value: 💰${savingsInitial}\n
            Final value after subtracting emergency fund value: 💰${savings}\n\n 
            Wants Fund is 30% of your monthly income and is reserved for whatever use you would like! If your monthly expenses are higher than what is in your needs fund, this is where the remaining amount will be subtracted from.\n
            Original value: 💰${wantsInitial}\n
            Final value after subtracting any possible overage: 💰${wants}\n\n
            Emergency Fund is subtracted from savings and is reserved for...emergencies! It is suggested to save up to three times you're monthly income to prepare yourself for any possible situations that could arise.\n
            This months investment: 💰${funds}`);
            });
          });
        }
      });
    });
  });
});
