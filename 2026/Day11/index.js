const { data } = require("./data");

const checkCondition = (condition, val) => {
  const [_, operation, num] = condition.split(" ");

  if (operation === "<") {
    return val < num;
  } else {
    return val > num;
  }
};

const doMath = (math, val) => {
  const mathSegments = math
    .split(" ")
    .map((e) => (e === "acc" ? val : e))
    .join(" ");

  return eval(mathSegments);
};

const doInstruction = (input, val) => {
  const instruction = input.split(" = ")[1];

  const [math, check] = instruction.split(" if ");

  if (check !== undefined && !checkCondition(check, val)) {
    return val;
  }

  return doMath(math, val);
};

const doReverseMath = (math, val) => {
  const [num1, operation, num2] = math.split(" ");

  if (num1 !== "acc") {
    return [num1, operation, val].join(" ");
  } else {
    if (operation === "+") {
      return [val, "-", num2].join(" ");
    }

    return [num2, "+", val].join(" ");
  }
};

const doReverseInstruction = (input, val) => {
  const instruction = input.split(" = ")[1];

  const [math, check] = instruction.split(" if ");

  const output = [];

  if (check !== undefined) {
    output.push(val);
  }

  const mathToEval = doReverseMath(math, val);
  const newVal = eval(mathToEval);

  if (check !== undefined && !checkCondition(check, newVal)) {
    return output;
  }

  output.push(newVal);

  return output;
};

const getUniqueNums = (nums) => {
  const uniqueNums = {};

  for (const num of nums) {
    if (uniqueNums[num] === undefined) {
      uniqueNums[num] = 0;
    }
  }

  return Object.keys(uniqueNums).map((x) => +x);
};

const getPotentialStartingNums = (input, val) => {
  let vals = [val];

  for (let i = 0; i < input.length; i++) {
    const instruction = input[i];

    const output = vals
      .map((val) => doReverseInstruction(instruction, val))
      .flat(Infinity);

    const sortedOutput = getUniqueNums(output).sort((a, b) => a - b);

    vals = [sortedOutput[0], sortedOutput[sortedOutput.length - 1]];
    // vals = [...sortedOutput];
  }

  return vals;
};

const getQ1Answer = (data) => {
  const instructions = data.split("\n");

  const startVal = 2026;

  const sum = instructions.reduce(
    (sum, num) => doInstruction(num, sum),
    startVal,
  );

  return sum;
};

const getQ2Answer = (data) => {
  const instructions = data.split("\n");

  const finalVal = 2026;

  const output = getPotentialStartingNums([...instructions].reverse(), [
    finalVal,
  ]);

  let possibleAnswers = 0;

  for (let x = output[0]; x <= output[1]; x++) {
    const num = instructions.reduce((sum, i) => doInstruction(i, sum), x);

    if (num === finalVal) {
      possibleAnswers++;
    }
  }

  return possibleAnswers;
};

const testInput = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`;

const testOutput = getQ2Answer(testInput);
console.log("\n\n Test Output:", testOutput);

// const q1Output = getQ1Answer(data);
// console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
