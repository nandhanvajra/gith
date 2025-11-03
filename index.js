const jsonfile = require("jsonfile");
const moment = require("moment");
const simpleGit = require("simple-git");
const random = require("random");

const git = simpleGit();
const path = "./data.json";

async function makeCommit(n) {
  if (n === 0) {
    await git.push();
    
    return;
  }

  const x = random.int(0, 54);
  const y = random.int(0, 6);
  const date = moment()
    .subtract(1, "y")
    .add(1, "d")
    .add(x, "w")
    .add(y, "d")
    .format();

  const data = { date };
  await jsonfile.writeFile(path, data);

  await git.add([path]);
  await git.commit(date, { "--date": date });

 

  await makeCommit(n - 1);
}

makeCommit(100);
