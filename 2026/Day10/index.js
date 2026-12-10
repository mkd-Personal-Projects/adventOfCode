const { data } = require("./data");

const getMazes = (input) => {
  const mazeWalls = [];

  for (let i = 0; i < input[0].length - 1; i++) {
    const char = input[1][i];

    if (char === "@") {
      mazeWalls.push(i - 1);
    }
  }

  mazeWalls.push(input[0].length - 1);

  const mazes = new Array(mazeWalls.length - 1).fill("").map(() => []);

  for (let y = 1; y < input.length - 1; y++) {
    for (let i = 0; i < mazeWalls.length - 1; i++) {
      const mazeRow = input[y].slice(mazeWalls[i] + 1, mazeWalls[i + 1]);
      mazes[i].push(mazeRow);
    }
  }

  return mazes;
};

const getValidMoves = (maze, x, y, direction) => {
  const validMoves = [];
  const placesToCheck = [];
  const SafePositions = [".", "S"];

  if (x !== 0 && direction !== "R" && SafePositions.includes(maze[y][x - 1])) {
    validMoves.push("L");
    placesToCheck.push(maze[y][x - 1]);
  }

  if (
    x !== maze[y].length - 1 &&
    direction !== "L" &&
    SafePositions.includes(maze[y][x + 1])
  ) {
    validMoves.push("R");
    placesToCheck.push(maze[y][x + 1]);
  }

  if (y !== 0 && direction !== "D" && SafePositions.includes(maze[y - 1][x])) {
    validMoves.push("U");
    placesToCheck.push(maze[y - 1][x]);
  }

  if (
    y !== maze.length - 1 &&
    direction !== "U" &&
    SafePositions.includes(maze[y + 1][x])
  ) {
    validMoves.push("D");
    placesToCheck.push(maze[y + 1][x]);
  }

  if (placesToCheck.includes("S")) {
    return [...validMoves, "S"];
  }

  return validMoves;
};

const getNewPos = (x, y, direction) => {
  if (direction === "L") {
    return { x: x - 1, y };
  }

  if (direction === "R") {
    return { x: x + 1, y };
  }

  if (direction === "U") {
    return { x, y: y - 1 };
  }

  if (direction === "D") {
    return { x, y: y + 1 };
  }
};

const findMazeSolution = (maze, x = 0, y = 0, direction = "", steps = []) => {
  if (steps.includes("S")) {
    return steps;
  }

  const pos = maze[y][x];

  if (pos === "@" || pos === ".") {
    const validMoves = getValidMoves(maze, x, y, direction);

    if (validMoves.includes("S")) {
      return [...steps, "S"];
    }

    for (const direction of validMoves) {
      const newPos = getNewPos(x, y, direction);

      const preSteps = findMazeSolution(maze, newPos.x, newPos.y, direction, [
        ...steps,
        direction,
      ]);

      if (preSteps.includes("S")) {
        return preSteps;
      }
    }
  }

  return [];
};

const getRegions = (input) => {
  const regions = [[]];

  let index = 0;
  for (const mazeLine of input) {
    if (mazeLine === "") {
      index++;
      regions.push([]);
      continue;
    }

    regions[index].push(mazeLine);
  }

  return regions;
};

const getRegionSolutions = (region) => {
  const mazes = getMazes(region);

  const solutions = [];

  for (const maze of mazes) {
    solutions.push(findMazeSolution(maze));
  }

  return solutions.reduce((s, m) => s + m.length, 0);
};

const getQ1Answer = (data) => {
  const input = data.split("\n");

  const regions = getRegions(input);

  let sum = 1;

  for (const region of regions) {
    sum *= getRegionSolutions(region);
  }

  return sum;
};

const getQ2Answer = (data) => {};

const testInput = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;

// const testOutput = getQ1Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
