const fs = require("fs");
const moment = require("moment");
const simpleGit = require("simple-git");

const git = simpleGit();
const path = "./data.json";

async function makeCommit(n) {
  if (n === 0) {
    await git.push("origin", "main");
    return;
  }

  const x = Math.floor(Math.random() * 55); // weeks
  const y = Math.floor(Math.random() * 7);  // days

  const date = moment()
    .subtract(1, "year")
    .add(1, "day")
    .add(x, "weeks")
    .add(y, "days")
    .format();

  const data = { id: n, date: date, random: Math.random() };
  fs.writeFileSync(path, JSON.stringify(data));

  await git.add([path]);
  await git.commit(`Commit #${n} on ${date}`, { "--date": date });

  await makeCommit(n - 1);
}

makeCommit(300);
