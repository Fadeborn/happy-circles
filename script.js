const gameBoxWidth = 600; // px
const gameBoxHeight = 600; // px
const circleRadius = 25; // px

const gameBox = document.querySelector("#game-box");

const circles = [];

function getRandNumber(num) {
  return Math.floor(Math.random() * num + 1);
}

function getRandColor(elem) {
  return (elem.style.backgroundColor = `rgb(
    ${getRandNumber(255)},
    ${getRandNumber(255)},
    ${getRandNumber(255)}
  )`);
}

function addCircle() {
  const x = getRandNumber(gameBoxWidth - circleRadius * 2);
  const y = getRandNumber(gameBoxHeight - circleRadius * 2);

  // if (x == circles.forEach(elem => elem.x )){

  // }

  const circle = document.createElement("div");

  getRandColor(circle);

  circle.className = "circle";
  circle.style.left = x + "px";
  circle.style.top = y + "px";
  gameBox.appendChild(circle);

  circles.push({
    x: circle.getBoundingClientRect().x,
    y: circle.getBoundingClientRect().y,
  });

  console.log(circles);
}

gameBox.addEventListener("click", () => {
  addCircle();
});

// for (let i = 0; i < 5; i++) {
//   addCircle();
// }

// console.log(gameBox.getBoundingClientRect());
// circles.push({ x: 346, y: 342 });
// circles.push({ x: 4, y: 3 });
// console.log(circles);
