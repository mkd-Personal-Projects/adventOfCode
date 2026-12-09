const { data } = require("./data");

const addCorners = (input) => {
  const topLeft = "F";
  const topRight = "7";
  const bottomLeft = "L";
  const bottomRight = "J";

  if (input[0][0] === ".") {
    addCharAtPos(input, 0, 0, topLeft);
  }

  if (input[0][input[0].length - 1] === ".") {
    addCharAtPos(input, input[0].length - 1, 0, topRight);
  }

  if (input[input.length - 1][0] === ".") {
    addCharAtPos(input, 0, input.length - 1, bottomLeft);
  }

  if (input[input.length - 1][input[0].length - 1] === ".") {
    addCharAtPos(input, input[0].length - 1, input.length - 1, bottomRight);
  }

  return input;
};

const getConnectionPoints = (
  input,
  x,
  y,
  validLeftConnections,
  validRightConnections,
  validTopConnections,
  validBottomConnections,
) => {
  const validConnectionPoints = [];

  if (x !== 0 && validLeftConnections.includes(input[y][x - 1])) {
    validConnectionPoints.push("left");
  }

  if (
    x !== input.length - 1 &&
    validRightConnections.includes(input[y][x + 1])
  ) {
    validConnectionPoints.push("right");
  }

  if (y !== 0 && validTopConnections.includes(input[y - 1][x])) {
    validConnectionPoints.push("top");
  }

  if (
    y !== input.length - 1 &&
    validBottomConnections.includes(input[y + 1][x])
  ) {
    validConnectionPoints.push("bottom");
  }

  return validConnectionPoints;
};

const getValidConnectionPoints = (line, x, y) => {
  const validLeftConnections = ["F", "L", "-"];
  const validRightConnections = ["7", "J", "-"];
  const validTopConnections = ["F", "7", "|"];
  const validBottomConnections = ["L", "J", "|"];

  const strongConnectionPoints = getConnectionPoints(
    line,
    x,
    y,
    validLeftConnections,
    validRightConnections,
    validTopConnections,
    validBottomConnections,
  );

  if (strongConnectionPoints.length === 2) {
    return strongConnectionPoints;
  }

  const weakConnectionPoints = getConnectionPoints(
    line,
    x,
    y,
    [...validLeftConnections, "."],
    [...validRightConnections, "."],
    [...validTopConnections, "."],
    [...validBottomConnections, "."],
  );

  return weakConnectionPoints;
};

const addCharAtPos = (input, x, y, val) => {
  input[y] = input[y]
    .split("")
    .map((char, i) => (i === x ? val : char))
    .join("");
};

const addNewConnectionPoint = (input, x, y, validConnectionPoints) => {
  if (
    validConnectionPoints.includes("left") &&
    validConnectionPoints.includes("right")
  ) {
    addCharAtPos(input, x, y, "-");
  }

  if (
    validConnectionPoints.includes("left") &&
    validConnectionPoints.includes("top")
  ) {
    addCharAtPos(input, x, y, "J");
  }

  if (
    validConnectionPoints.includes("left") &&
    validConnectionPoints.includes("bottom")
  ) {
    addCharAtPos(input, x, y, "7");
  }

  if (
    validConnectionPoints.includes("right") &&
    validConnectionPoints.includes("top")
  ) {
    addCharAtPos(input, x, y, "L");
  }

  if (
    validConnectionPoints.includes("right") &&
    validConnectionPoints.includes("bottom")
  ) {
    addCharAtPos(input, x, y, "F");
  }

  if (
    validConnectionPoints.includes("top") &&
    validConnectionPoints.includes("bottom")
  ) {
    addCharAtPos(input, x, y, "|");
  }
};

const fixReasonableGaps = (input) => {
  let changesMade = false;

  for (let y = 0; y < input.length; y++) {
    const line = input[y];

    for (let x = 0; x < line.length; x++) {
      if (line[x] !== ".") {
        continue;
      }

      const connectionPoints = getValidConnectionPoints(input, x, y);

      if (connectionPoints.length === 2) {
        changesMade = true;
        addNewConnectionPoint(input, x, y, connectionPoints);
      }
    }
  }

  return changesMade;
};

const getPrintTime = (input) => {
  const printTimes = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
  };

  let total = 0;

  for (let y = 0; y < input.length; y++) {
    const line = input[y];

    for (let x = 0; x < line.length; x++) {
      if (printTimes[line[x]] !== undefined) {
        total += (x * 1000 + y + 1) * printTimes[line[x]];
      }
    }
  }

  return total;
};

const getQ1Answer = (data) => {
  const lines = data.split("\n");
  addCorners(lines);

  let changesMade = true;

  while (changesMade) {
    changesMade = fixReasonableGaps(lines);
  }

  fixReasonableGaps(lines);
  fixReasonableGaps(lines);

  const time = getPrintTime(lines);

  console.log(lines.join("\n"), "\n", time);
};

const getQ2Answer = (data) => {};

const testInput = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;

const testOutput = getQ1Answer(testInput);
console.log("\n\n Test Output:", testOutput);

// const q1Output = getQ1Answer(data);
// console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
