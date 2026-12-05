const { data } = require("./data");

const getOctalValue = (num) => {
  const remainders = [];

  while (num > 0) {
    remainders.unshift(num % 8);
    num = Math.floor(num / 8);
  }

  return +remainders.join("");
};

const multiplyByN = (num, action) => {
  const num2 = +action.split("")[1];

  return num * num2;
};

const divideByN = (num, action) => {
  if (num === 0) return 0;
  const num2 = +action.split("")[1];

  return Math.floor(num / num2);
};

const replaceDigitsByN = (num, action) => {
  const numToReplace = +action.split("")[0];
  const numToUse = +action.split("")[3];

  let tempNum = num.toString();

  return +tempNum
    .split("")
    .reduce(
      (finalNum, currNum) =>
        currNum == numToReplace
          ? (finalNum += numToUse)
          : (finalNum += currNum),
      "",
    );
};

const pressN = (num, n) => {
  if (num === 0) return +n;

  return +(`${num}` + n);
};

const backSpace = (num) => {
  num = num.toString();
  return +num.slice(0, num.length - 1);
};

const getActions = (data) => {
  return data.split(" ").reduce((actions, action) => {
    actions.push(action.replace(/\[|\]/g, ""));

    return actions;
  }, []);
};

const performAction = (num, action) => {
  if (action[0] === "*") {
    if (num > 2000) return num;
    return checkCalc(num, action, multiplyByN);
  } else if (action[0] === "/") {
    return checkCalc(num, action, divideByN);
  } else if (action[0] === "o") {
    if (num >= 4096) return num;
    return checkCalc(num, action, getOctalValue);
  } else if (action[0] === "b") {
    return checkCalc(num, action, backSpace);
  } else if (action[1] === "-") {
    return checkCalc(num, action, replaceDigitsByN);
  } else {
    return checkCalc(num, action, pressN);
  }
};

const runActions = (num, actions) => {
  const nums = [];

  for (const action of actions) {
    nums.push(performAction(num, action));
  }

  return nums;
};

const filterNums = (nums) => {
  return nums.reduce(
    (filter, num) =>
      filter.includes(num) || num == 0 ? filter : [...filter, num],
    [],
  );
};

const getOutcomesFromOutcomes = (source, destination, actions) => {
  for (const outcomes of source) {
    for (const outcome of outcomes) {
      const results = filterNums(runActions(outcome, actions));
      destination.push(results);
    }
  }

  return destination;
};

const getQ1Answer = (data) => {
  const actions = getActions(data);

  const ans = { 0: [[0]] };

  for (let i = 0; i < 3; i++) {
    ans[i + 1] = [];

    getOutcomesFromOutcomes(ans[i], ans[i + 1], actions);
  }

  return filterNums(Object.values(ans).flat(2)).reduce(
    (total, num) => (total += +num),
    0,
  );
};

const checkCalc = (num, action, calc) => {
  const ans = calc(num, action);
  if (hasValidDigitAmount(ans)) {
    return ans;
  }

  return num;
};

const hasValidDigitAmount = (num) => {
  return num.toString().split("").length <= 4;
};

const getQ2Answer = (data) => {
  const actions = getActions(data);

  let numsToCheck = [0];
  let numsAlreadyChecked = [];

  while (numsToCheck.length !== 0) {
    const newNums = [];

    for (const num of numsToCheck) {
      const results = filterNums(runActions(num, actions));
      newNums.push(...results);
    }

    numsAlreadyChecked = filterNums([...numsAlreadyChecked, ...numsToCheck]);

    numsToCheck = [
      ...filterNums(newNums).filter((num) => !numsAlreadyChecked.includes(num)),
    ];
  }

  return numsAlreadyChecked.reduce((total, num) => (total += +num), 0);
};

const testInput = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

// const testOutput = getQ2Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
const q2Output = getQ2Answer(data);

console.log("\n\n Q1 Output:", q1Output);
console.log("\n\n Q2 Output:", q2Output);
