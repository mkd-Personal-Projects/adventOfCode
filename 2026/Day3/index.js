const { data } = require("./data");

const isTree = (input, x, y) => {
  if (x > input[0].length - 1 || x < 0) return false;
  if (y > input.length - 1 || y < 0) return false;
  return input[y][x] == "#";
};

const isSquare = (input, x, y, z) => {
  const topLeft = isTree(input, x, y);
  const topRight = isTree(input, x + z, y);
  const bottomLeft = isTree(input, x, y + z);
  const bottomRight = isTree(input, x + z, y + z);

  return topLeft && topRight && bottomLeft && bottomRight;
};

const getAllSquaresAtPos = (input, x, y) => {
  let squareCount = 0;

  for (let i = y + 1; i < input.length; i++) {
    const distanceToCheck = i - y;

    if (
      isTree(input, x, y + distanceToCheck) &&
      isSquare(input, x, y, distanceToCheck)
    ) {
      squareCount++;
    }
  }

  return squareCount;
};

const getAllGridAlignedSquares = (input, x = 0, y = 0) => {
  let squareCount = 0;

  for (let i = y; i < input.length - 1; i++) {
    for (let j = x; j < input[y].length - 1; j++) {
      if (isTree(input, j, i)) {
        squareCount += getAllSquaresAtPos(input, j, i);
      }
    }
  }

  return squareCount;
};

const getQ1Answer = (data) => {
  const input = data.split("\n");

  const squareCount = getAllGridAlignedSquares(input);

  return squareCount;
};

const getAllRotatedSquares = (input, x = 0, y = 0) => {
  let squareCount = 0;

  for (let i = y; i < input.length - 1; i++) {
    for (let j = x; j < input[y].length - 1; j++) {
      if (isTree(input, j, i)) {
        squareCount += getAllRotatedSquaresAtPos(input, j, i);
      }
    }
  }

  return squareCount;
};

const isRotatedSquare = (input, x, y, xDistanceToCheck, yDistanceToCheck) => {
  const top = isTree(input, x, y);
  const right = isTree(input, x + xDistanceToCheck, y + yDistanceToCheck);
  const bottom = isTree(
    input,
    x + xDistanceToCheck - yDistanceToCheck,
    y + xDistanceToCheck + yDistanceToCheck,
  );
  const left = isTree(input, x - yDistanceToCheck, y + xDistanceToCheck);

  return top && right && bottom && left;
};

const getAllRotatedSquaresAtPos = (input, x, y) => {
  let squareCount = 0;

  for (let i = y + 1; i < input.length; i++) {
    const yDistanceToCheck = i - y;

    for (let j = x + 1; j < input[i].length; j++) {
      const xDistanceToCheck = j - x;

      if (isRotatedSquare(input, x, y, xDistanceToCheck, yDistanceToCheck)) {
        squareCount++;
      }
    }
  }

  return squareCount;
};

const getQ2Answer = (data) => {
  const input = data.split("\n");

  let squareCount = getAllGridAlignedSquares(input);
  squareCount += getAllRotatedSquares(input);

  return squareCount;
};

const testInput = `#######
#######
#######
#######
#######
#######
#######`;

// const testOutput = getQ2Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
const q2Output = getQ2Answer(data);

console.log("\n\n Q1 Output:", q1Output);
console.log("\n\n Q2 Output:", q2Output);
