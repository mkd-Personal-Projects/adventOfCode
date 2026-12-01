const { data } = require("./data");

const getOccurrences = (input) => {
  const occurrences = {};

  const lines = input.split("\n");

  for (let i = 0; i < lines.length; i++) {
    occurrences[lines[i]] = occurrences[lines[i]]
      ? occurrences[lines[i]] + 1
      : 1;
  }

  return occurrences;
};

const sortOccurrences = (occurrences) => {
  const sortedOccurrences = [];

  for (const id in occurrences) {
    sortedOccurrences.push({ id, occurrences: occurrences[id] });
  }

  sortedOccurrences.sort((a, b) => b.occurrences - a.occurrences);

  return sortedOccurrences;
};

const multiplyOccurrences = (sortedOccurrences) => {
  return sortedOccurrences.reduce((total, { id }) => total * id, 1);
};

const getQ1Answer = (input) => {
  const sortedOccurrences = sortOccurrences(getOccurrences(input));

  const top3 = [
    sortedOccurrences[0],
    sortedOccurrences[1],
    sortedOccurrences[2],
  ];

  return multiplyOccurrences(top3);
};

const getQ2Answer = (input) => {
  const sortedOccurrences = sortOccurrences(getOccurrences(input));

  const bottom3 = [
    sortedOccurrences[sortedOccurrences.length - 3],
    sortedOccurrences[sortedOccurrences.length - 2],
    sortedOccurrences[sortedOccurrences.length - 1],
  ];

  return multiplyOccurrences(bottom3);
};

const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

// const testOutput = getQ1Answer(testInput);
const q1Output = getQ1Answer(data);
const q2Output = getQ2Answer(data);

console.log("\n\n Q1 Output:", q1Output);
console.log("\n\n Q2 Output:", q2Output);
