const { data } = require("./data");

const formatPos = (pos) => {
  return pos.split(",").map((a) => +a);
};

const handleBetween = (local, unformattedPos, instructions) => {
  const regex = /between ([A-Z]*) and ([A-Z]*)/;
  const [_, from, to] = unformattedPos.match(regex);

  if (instructions[from] !== undefined && instructions[to] !== undefined) {
    instructions[local] = [0, 0].map(
      (_, i) => (instructions[from][i] + instructions[to][i]) / 2,
    );

    return true;
  }

  return false;
};

const handleFrom = (local, unformattedPos, instructions) => {
  const [pos, from] = unformattedPos.split(" from ");

  if (instructions[from] !== undefined) {
    instructions[local] = formatPos(pos).map(
      (p, i) => instructions[from][i] + p,
    );

    return true;
  }

  return false;
};

const findShovel = (data) => {
  const instructions = {};
  let shovel = [];
  const queue = data.split("\n").filter((a) => {
    if (/^SHOVEL /.test(a)) {
      shovel = a.split(" is ");
      return false;
    }

    return true;
  });

  const [startingLocal, startingPos] = queue[0].split(" is at ");
  instructions[startingLocal] = formatPos(startingPos);

  for (let i = 1; i < queue.length; i++) {
    const [local, unformattedPos] = queue[i].split(" is ");

    if (handleBetween(shovel[0], shovel[1], instructions, queue)) {
      break;
    }

    if (/^at /.test(unformattedPos)) {
      const regex = /at (\d*,\d*)/;
      instructions[local] = formatPos(unformattedPos.match(regex)[1]);
    } else if (/ from /.test(unformattedPos)) {
      const hasBeenHandled = handleFrom(
        local,
        unformattedPos,
        instructions,
        queue,
      );

      if (!hasBeenHandled) {
        queue.splice(i, 1);
        queue.push([local, unformattedPos].join(" is "));
        i--;
        continue;
      }
    } else if (/^between /.test(unformattedPos)) {
      const hasBeenHandled = handleBetween(
        local,
        unformattedPos,
        instructions,
        queue,
      );

      if (!hasBeenHandled) {
        queue.splice(i, 1);
        queue.push([local, unformattedPos].join(" is "));
        i--;
        continue;
      }
    }
  }

  return instructions["SHOVEL"];
};

const getQ1Answer = (data) => {
  const pos = findShovel(data);

  return pos.join(",");
};

const findX = (data) => {
  const instructions = {};
  let x = [];
  const queue = data.split("\n");

  const [startingLocal, startingPos] = queue[0].split(" is at ");
  instructions[startingLocal] = formatPos(startingPos);

  for (let i = 1; i < queue.length; i++) {
    const [local, unformattedPos] = queue[i].split(" is ");

    if (/^at /.test(unformattedPos)) {
      const regex = /at (\d*,\d*)/;
      instructions[local] = formatPos(unformattedPos.match(regex)[1]);
    } else if (/ from /.test(unformattedPos)) {
      const hasBeenHandled = handleFrom(
        local,
        unformattedPos,
        instructions,
        queue,
      );

      if (!hasBeenHandled) {
        queue.splice(i, 1);
        queue.push([local, unformattedPos].join(" is "));
        i--;
        continue;
      }
    } else if (/^between /.test(unformattedPos)) {
      const hasBeenHandled = handleBetween(
        local,
        unformattedPos,
        instructions,
        queue,
      );

      if (!hasBeenHandled) {
        queue.splice(i, 1);
        queue.push([local, unformattedPos].join(" is "));
        i--;
        continue;
      }
    }

    console.log(queue);
  }

  return instructions["X"];
};

const getQ2Answer = (data) => {
  const pos = findX(data);

  return pos.join(",");
};

const testInput = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

// const testOutput = getQ1Answer(testInput);
// console.log("\n\n Test Output:", testOutput);

// const q1Output = getQ1Answer(data);
// console.log("\n\n Q1 Output:", q1Output);

const q2Output = getQ2Answer(data);
console.log("\n\n Q2 Output:", q2Output);
