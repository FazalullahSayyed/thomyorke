import jsonfile from "jsonfile";
import moment from "moment";
import { simpleGit } from "simple-git";
import random from "random";

const git = simpleGit();
const path = "./data.json";

const makeCommits = async (numberOfCommits, startYear, endYear) => {
  for (let i = 1; i <= numberOfCommits; i++) {
    const year = random.int(startYear, endYear);
    const dayOfYear = random.int(1, moment({ year }).isLeapYear() ? 366 : 365);

    const date = moment()
      .year(year)
      .dayOfYear(dayOfYear)
      .hour(random.int(9, 22))
      .minute(random.int(0, 59))
      .second(random.int(0, 59))
      .format();

    const data = {
      date,
      commit: i,
    };

    try {
      await jsonfile.writeFile(path, data);

      await git.add(path);

      await git.env({
        ...process.env,
        GIT_AUTHOR_DATE: date,
        GIT_COMMITTER_DATE: date,
      }).commit(`Commit ${i} - ${date}`);

      console.log(`${i}/${numberOfCommits}: ${date}`);
    } catch (error) {
      console.error(`Commit ${i} failed:`, error.message);
      return;
    }
  }

  try {
    await git.push();
    console.log("All commits pushed successfully.");
  } catch (error) {
    console.error("Push failed:", error.message);
  }
};

makeCommits(500, 2022, 2025);