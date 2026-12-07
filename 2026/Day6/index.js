const { data } = require("./data");

const parseInstructions = (data) => {
  const instructions = [];
  let shovel = "";
  const input = data.split("\n").filter((a) => {
    if (/^SHOVEL /.test(a)) {
      shovel = a;
      return false;
    }

    return true;
  });

  console.log(input, shovel);

  return instructions;
};

const getQ1Answer = (data) => {
  const instructions = parseInstructions(data);
};

const getQ2Answer = (data) => {};

const testInput = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

const testOutput = getQ1Answer(testInput);
console.log("\n\n Test Output:", testOutput);

// const q1Output = getQ1Answer(data);
// console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
