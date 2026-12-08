const { data } = require("./data");

const getNodeConnectionLookup = (input) => {
  const nodeConnectionLookup = {};

  for (let i = 0; i < input.length; i++) {
    const line = input[i].split("-");
    const node = line[0];
    const connections = line[1].split(",");

    nodeConnectionLookup[node] = connections;
  }

  return nodeConnectionLookup;
};

const fillMissingLookupConnections = (lookup) => {
  for (const node in lookup) {
    for (const nodes of lookup[node]) {
      if (!lookup[nodes]) {
        lookup[nodes] = [];
      }

      if (!lookup[nodes].includes(node)) {
        lookup[nodes].push(node);
      }
    }
  }

  return lookup;
};

const getCorners = (lookup) => {
  return Object.keys(lookup).filter((a) => lookup[a].length === 2);
};

const getSides = (lookup) => {
  return Object.keys(lookup).filter((a) => lookup[a].length === 3);
};

const generateGrid = (gridSize) => {
  const grid = new Array(gridSize);

  for (let i = 0; i < grid.length; i++) {
    grid[i] = [...new Array(gridSize)];
  }

  return grid;
};

const getValidNextNode = (
  lookup,
  connectedNodes,
  traversedNodes,
  grid,
  x,
  y,
) => {
  const cornerNode = connectedNodes.find(
    (node) => lookup[node].length === 2 && !traversedNodes.includes(node),
  );

  if (cornerNode) {
    traversedNodes.push(cornerNode);
    grid[y][x] = cornerNode;
    return;
  }

  const sideNode = connectedNodes.find(
    (node) => lookup[node].length === 3 && !traversedNodes.includes(node),
  );

  traversedNodes.push(sideNode);
  grid[y][x] = sideNode;
};

const fillGridOuterRow = (lookup, grid, cornerNode, y) => {
  grid[y][0] = cornerNode;

  const traversedNodes = [cornerNode];

  for (let x = 1; x < grid[y].length; x++) {
    const prevNode = grid[y][x - 1];

    const connectedNodes = lookup[prevNode];

    getValidNextNode(lookup, connectedNodes, traversedNodes, grid, x, y);
  }

  return grid;
};

const findNewRowStartingPoint = (lookup, grid, y) => {
  const previousRow = grid[y - 1][0];

  return lookup[previousRow].filter((a) => !grid.flat().includes(a))[0];
};

const fillNextRow = (lookup, grid, y) => {
  const startingNode = findNewRowStartingPoint(lookup, grid, y);

  grid[y][0] = startingNode;

  const traversedNodes = [startingNode];

  for (let x = 1; x < grid[y].length; x++) {
    const prevNode = grid[y][x - 1];

    const connectedPrevNodes = lookup[prevNode];

    const aboveNode = grid[y - 1][x];
    const connectedAboveNodes = lookup[aboveNode];

    const validNode = connectedPrevNodes
      .filter((node) => connectedAboveNodes.includes(node))
      .filter((node) => !grid[y - 1].includes(node))[0];

    traversedNodes.push(validNode);
    grid[y][x] = validNode;
  }

  return grid;
};

const findGridCenter = (grid) => {
  const centerY = Math.floor(grid.length / 2);
  const centerX = Math.floor(grid[0].length / 2);

  return grid[centerY][centerX];
};

const getQ1Answer = (data) => {
  const lines = data.split("\n");

  const lookup = getNodeConnectionLookup(lines);
  fillMissingLookupConnections(lookup);

  const cornerNode = getCorners(lookup)[0];
  const sideNodes = getSides(lookup);

  const grid = generateGrid(sideNodes.length / 4 + 2);

  fillGridOuterRow(lookup, grid, cornerNode, 0);

  for (let x = 1; x < grid.length; x++) {
    fillNextRow(lookup, grid, x);
  }

  return { center: findGridCenter(grid), grid };
};

const findNode = (grid, node) => {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const currNode = grid[y][x];

      if (currNode == node) {
        return { node, x, y };
      }
    }
  }

  return { node, x: -1, y: -1 };
};

const getQ2Answer = (data) => {
  const { grid } = getQ1Answer(data);

  grid.reverse();
  // grid.forEach((row) => row.reverse());
  // console.log(grid, grid.length, grid[0].length);

  console.log(findNode(grid, 1)); //    { node: 1, x: 27, y: 4 }
  console.log(findNode(grid, 2)); //    { node: 2, x: 9, y: 33 }
  console.log(findNode(grid, 3)); //    { node: 3, x: 36, y: 9 }
  console.log(findNode(grid, 2026)); // { node: 2026, x: 26, y: 12 }
};

const testInput = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

// const testOutput = getQ1Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

// const q1Output = getQ1Answer(data);
// console.log("\n\n Q1 Output:", q1Output);

const q2Output = getQ2Answer(data);
console.log("\n\n Q2 Output:", q2Output);
