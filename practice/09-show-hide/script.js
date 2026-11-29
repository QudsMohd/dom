// Task 9: showHide (Medium)
// The button shows and hides the answer, and its text changes too.
//
// - Use the class "hidden" with classList.toggle.
// - Use classList.contains to choose the button text.
//
// Expected result:
// At the start the answer is hidden and the button says "Show answer".
// Click: the answer is visible and the button says "Hide answer".
// Click again: back to the start.

// your code
const answerr = document.getElementById('answer');
const btn = document.getElementById('answer-btn');


btn.addEventListener("click", ()=> {
    answerr.classList.toggle('hidden');

    if (answerr.classList.contains('hidden')){
        btn.textContent = "Show answer";
    }
    else {
        btn.textContent = "Hide answer";
    }
})
