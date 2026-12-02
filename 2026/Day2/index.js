const { data } = require("./data");

const waypoints = "roygbv";

const findNextChar = (waypoints, char, startIndex = 1) => {
  const index = startIndex % waypoints.length;

  const formattedWaypoints = [
    ...waypoints.slice(index),
    ...waypoints.slice(0, index),
  ];

  for (let i = 0; i < formattedWaypoints.length; i++) {
    if (formattedWaypoints[i] == char) {
      return ++i;
    }
  }

  return formattedWaypoints.length - 1;
};

const calcTotalDistance = (waypoints, input) => {
  let totalDistanceTravelled = findNextChar(waypoints, input[0]);

  for (let i = 1; i < input.length; i++) {
    totalDistanceTravelled += findNextChar(
      waypoints,
      input[i],
      totalDistanceTravelled + 1,
    );
  }

  return totalDistanceTravelled;
};

const getQ1Answer = (data) => {
  const input = data.split("");
  const waypointChars = waypoints.split("");

  return calcTotalDistance(waypointChars, input);
};

const getCharTotals = (input) => {
  const charTotals = { ordered: [] };

  for (let i = 0; i < input.length; i++) {
    charTotals[input[i]] = charTotals[input[i]] ? charTotals[input[i]] + 1 : 1;

    if (!charTotals.ordered.includes(input[i])) {
      charTotals.ordered.push(input[i]);
    }
  }

  return charTotals;
};

const getQ2Answer = (data) => {
  const input = data.split("");
  const waypointChars = waypoints.split("");

  const charTotals = getCharTotals(input);

  const orderedChars = ["r", "v", "b", "g", "y", "o"];

  charTotals.ordered = orderedChars.filter((char) =>
    charTotals.ordered.includes(char),
  );

  let totalDistance = calcTotalDistance(waypointChars, charTotals.ordered);

  for (char in charTotals) {
    if (char == "ordered") continue;

    totalDistance += (charTotals[char] - 1) * 6;
  }

  return totalDistance;
};

const testInput = `roygbvroygbvroygbv`;

// const testOutput = getQ2Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
const q2Output = getQ2Answer(data);

console.log("\n\n Q1 Output:", q1Output);
console.log("\n\n Q2 Output:", q2Output);
