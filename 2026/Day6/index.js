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

const validNodesToSearch = (lookup, node, sideNodes) => {
  return lookup[node].filter((node) => !sideNodes.includes(node));
};

const findRouteToTheCenter = (lookup, start, limit, sideNodes) => {
  let nodesSearched = [];
  let nodesToSearch = validNodesToSearch(lookup, start, sideNodes);

  while (nodesToSearch.length !== 0) {
    const newValidNodes = [];
    for (const node of nodesToSearch) {
      newValidNodes.push(...validNodesToSearch(lookup, node, sideNodes));
    }

    nodesSearched = nodesToSearch;
    nodesToSearch = newValidNodes.filter(
      (node) => !nodesSearched.includes(node),
    );
  }

  return nodesSearched;
};

const getQ1Answer = (data) => {
  const lines = data.split("\n");

  const lookup = getNodeConnectionLookup(lines);
  fillMissingLookupConnections(lookup);

  const cornerNodes = getCorners(lookup);
  const sideNodes = getSides(lookup);

  const grid = generateGrid(sideNodes.length / 4 + 2);

  for (let i = 0; i < cornerNodes.length; i++) {
    fillGridOuterRow(lookup, grid, cornerNodes[i], i);
  }

  const middleNode = Math.round(grid[0].length / 2);

  console.log(
    findRouteToTheCenter(
      lookup,
      grid[0][middleNode],
      sideNodes.length / 4 + 2,
      sideNodes,
    ),
  );

  console.log(grid[0][middleNode], grid[1][middleNode]);
};

const getQ2Answer = (data) => {};

const testInput = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

// const testOutput = getQ1Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
