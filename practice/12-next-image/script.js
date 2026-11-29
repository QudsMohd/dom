// Task 12: nextImage (Medium)
// The button shows the next picture. After the last one it starts again.
//
// - Keep the current index in a variable.
// - Change src and alt, and show "1 / 3" style text.
// - After the last picture go back to index 0.
//
// Expected result:
// First click: Mouse and "2 / 3".
// Second click: Monitor and "3 / 3".
// Third click: Keyboard and "1 / 3".

const images = [
  { src: "images/keyboard.svg", alt: "Keyboard" },
  { src: "images/mouse.svg", alt: "Mouse" },
  { src: "images/monitor.svg", alt: "Monitor" },
];

// your code
const imgg= document.getElementById('photo');
const positionn =  document.getElementById('position');
const btn =  document.getElementById('next');

let imgIndex=0;

function updateImg(src,alt) {
  imgg.src= src;
  imgg.alt = alt; 
}

function goNext() {
  imgIndex++;

  if (imgIndex> images.length - 1) {
    imgIndex = 0; 
  }

  positionn.textContent = `${imgIndex +1}/ ${images.length}`;
  updateImg(images[imgIndex].src, images[imgIndex].alt);

}
 btn.addEventListener("click", goNext);
