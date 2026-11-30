// Task 17: selectPlan (Medium)
// The user selects one plan. Only one card is selected at a time.
//
// - Add a click listener to every card.
// - On click remove the class "selected" from all cards, then add it to the clicked card.
// - Show "You chose: name" using the card text.
//
// Expected result:
// Click "Pro": only Pro has a blue border and the text says "You chose: Pro".
// Click "Basic": only Basic is selected.

// your code
const cards = document.querySelectorAll(".card");
const result = document.getElementById("result");

for (const card of cards) {

    card.addEventListener("click", () => {

        for (const c of cards) {
            c.classList.remove("selected");
        }

        card.classList.add("selected");

        result.textContent = `You chose: ${card.textContent}`;

    });

}