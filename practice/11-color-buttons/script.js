// Task 11: colorButtons (Medium)
// Each button paints the box in its own color.
//
// - Select all buttons with querySelectorAll and add a listener to each one in a loop.
// - The button text is the color name, so you can use it as the value.
//
// Expected result:
// Click "green": the box is green and the paragraph shows "Color: green".
// The other buttons work the same way.

// your code
const btns = document.querySelectorAll(".color-btn");
const labell = document.getElementById("label");
const boxx = document.getElementById("box");

for (const btn of btns){
    btn.addEventListener("click", ()=> {
        const color = btn.textContent;
        boxx.style.background = color;
        labell.textContent= ` Color: ${color}`
    })
}