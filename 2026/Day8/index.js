const { data } = require("./data");

const getSeedData = (data) => {
  const lines = data.split("\n");

  const seed = lines[0].split(": ")[1];

  const passLength = +lines[2].split(": ")[1];

  const start = +lines[1].split(": ")[1];

  return { seed, passLength, start };
};

const generatePasscode = (seed, targetLength) => {
  let passcode = seed;

  for (let i = 0; passcode.length <= targetLength; i++) {
    const cut = passcode
      .split("")
      .splice(i, i + 1)
      .reverse()
      .join("");

    passcode += cut;
  }

  return passcode;
};

const getQ1Answer = (data) => {
  const { seed, start, passLength } = getSeedData(data);

  const passcode = generatePasscode(seed, start + 1 + passLength);

  return passcode
    .split("")
    .splice(start - 1, passLength)
    .join("");
};

const getQ2Answer = (data) => {};

const testInput = `Seed: abcde
Password start: 60
Password length: 8`;

// const testOutput = getQ1Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

const q1Output = getQ1Answer(data);
console.log("\n\n Q1 Output:", q1Output);

// const q2Output = getQ2Answer(data);
// console.log("\n\n Q2 Output:", q2Output);
