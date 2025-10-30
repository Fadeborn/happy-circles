const gameBoxWidth = 600; // px
const gameBoxHeight = 600; // px
const circleRadius = 25; // px
const startWith = 30; // circles

const gameBox = document.querySelector("#game-box");

const circles = [];

function getRandNumber(num) {
  return Math.floor(Math.random() * num + 1);
}

function getRandColor() {
  return `rgb(
    ${getRandNumber(255)},
    ${getRandNumber(255)},
    ${getRandNumber(255)}
  )`;
}

function doesOverlp(newCircleX, newCircleY, circles) {
  let overlapX = 0;
  let overlapY = 0;

  for (const circle of circles) {
    if (circle.x > newCircleX) {
      overlapX = circle.x - newCircleX;
    } else {
      overlapX = newCircleX - circle.x;
    }

    if (circle.y > newCircleY) {
      overlapY = circle.y - newCircleY;
    } else {
      overlapY = newCircleY - circle.y;
    }

    if (overlapX < circleRadius * 2 && overlapY < circleRadius * 2) {
      return true;
    }
  }

  return false;
}

function addCircle(x, y, color) {
  const circle = document.createElement("div");

  getRandColor();

  circle.className = "circle";
  circle.style.backgroundColor = color;
  circle.style.left = x + "px";
  circle.style.top = y + "px";
  gameBox.appendChild(circle);

  circles.push({
    x: x,
    y: y,
  });

  console.log(circles);
}

gameBox.addEventListener("click", () => {
  let x = getRandNumber(gameBoxWidth - circleRadius * 2);
  let y = getRandNumber(gameBoxHeight - circleRadius * 2);
  let color = getRandColor();

  if (doesOverlp(x, y, circles)) {
    console.log("Overlap");
  } else {
    addCircle(x, y, color);
  }
});

// addCircle(10, 10);
// addCircle(50, 10);

let overlap = 0;

for (let i = 0; i < startWith; i++) {
  let x = getRandNumber(gameBoxWidth - circleRadius * 2);
  let y = getRandNumber(gameBoxHeight - circleRadius * 2);
  let color = getRandColor();

  if (doesOverlp(x, y, circles)) {
    overlap++;
    --i;
  } else {
    addCircle(x, y, color);
  }
}

console.log("Overlap: " + overlap);

// console.log(gameBox.getBoundingClientRect());
// circles.push({ x: 346, y: 342 });
// circles.push({ x: 4, y: 3 });
// console.log(circles);
