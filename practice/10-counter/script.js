// Task 10: counter (Medium)
// Make a counter with three buttons.
//
// - Keep the number in a variable outside the listeners.
// - "+" adds 1, "-" removes 1, "Reset" sets 0.
// - The number never goes below 0.
//
// Expected result:
// "+" three times shows 3, then "-" shows 2.
// "Reset" shows 0, and "-" keeps it at 0.

// your code

let num = 0;
const countt = document.getElementById('count');
const minusBtn = document.getElementById('minus');

const plusBtn = document.getElementById('plus');
const resetBtn = document.getElementById('reset');

plusBtn.addEventListener("click", ()=> {
    if (num>= 0 ){
        num++;
        countt.textContent= num;
    }
    
});

minusBtn.addEventListener("click", ()=> {
     if (num>0 ){
        num--;
        countt.textContent= num;
    }
});

resetBtn.addEventListener("click", ()=> {
    countt.textContent= 0;
})



