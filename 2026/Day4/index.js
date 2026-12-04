const { data } = require("./data");

const checkChar = (lineA, indexA, lineB, indexB) => {
  if (lineB[indexB] === "?" && lineA[indexA] !== "?") {
    lineB[indexB] = lineA[indexA];
    return true;
  }

  if (lineA[indexA] === "?" || lineB[indexB] === "?") {
    return true;
  }

  return lineA[indexA] === lineB[indexB];
};

const getShortestPatternLength = (line) => {
  const startingLength = getUniqueCharsLength(line);
  if (startingLength < 2) return 1;

  const shortestPattern = [...line.slice(0, startingLength)];
  let wildCardPattern = [...shortestPattern];

  for (let i = startingLength; i < line.length; i++) {
    if (checkPattern(line, wildCardPattern)) {
      break;
    }

    const char = line[i];
    shortestPattern.push(char);
    wildCardPattern = [...shortestPattern];
  }

  return shortestPattern.length;
};

const checkPattern = (line, pattern) => {
  for (let i = 0; i < line.length; i++) {
    if (!checkChar(line, i, pattern, i % pattern.length)) {
      return false;
    }
  }

  return true;
};

const getUniqueCharsLength = (line) => {
  const uniqueChars = [];

  for (const char of line) {
    if (!uniqueChars.includes(char) && char !== "?") {
      uniqueChars.push(char);
    }
  }

  return uniqueChars.length;
};

const getQ1Answer = (data) => {
  const lines = data.split("\n");
  let total = 0;

  for (const line of lines) {
    total += getShortestPatternLength(line) || 1;
  }

  return total;
};

const getQ2Answer = (data) => {
  const input = data.replace(/\n/g, "");

  return getQ1Answer(input);
};

const testInput = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

const testOutput = getQ1Answer(testInput);
console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
const q2Output = getQ2Answer(data);

console.log("\n\n Q1 Output:", q1Output);
console.log("\n\n Q2 Output:", q2Output);
