import jsonfile from "jsonfile";
import moment from "moment";
import { simpleGit } from "simple-git";
import random from "random";

const git = simpleGit();
const path = "./data.json";

const makeCommits = (n) => {
  if (n === 0) {
    return git.push();
  }

  const x = random.int(0, 54);
  const y = random.int(0, 6);

  const date = moment()
    .subtract(1, "year")
    .add(1, "day")
    .add(x, "weeks")
    .add(y, "days")
    .format();

  const data = {
    date,
  };

  console.log(`${n}: ${date}`);

  jsonfile.writeFile(path, data, async (error) => {
    if (error) {
      console.error("Failed to write data.json:", error);
      return;
    }

    try {
      await git.add([path]);
      await git.commit(date, {
        "--date": date,
      });

      makeCommits(n - 1);
    } catch (error) {
      console.error("Git operation failed:", error);
    }
  });
};

makeCommits(500);