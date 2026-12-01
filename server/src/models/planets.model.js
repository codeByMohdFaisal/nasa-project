const { parse } = require("csv-parse");
const fs = require("fs");

const planets = [
  // {
  //   planet_name: "Planet 1",
  // },
  // {
  //   planet_name: "Planet 2",
  // },
  // {
  //   planet_name: "Planet 3",
  // },
  // {
  //   planet_name: "Planet 4",
  // },
  // {
  //   planet_name: "Planet 5",
  // },
  // {
  //   planet_name: "Planet 6",
  // },
];

fs.createReadStream("data/cumulative_2026.11.18_17.56.39.csv")
  .pipe(
    parse({
      comment: "#",
      columns: true,
    }),
  )
  .on("data", (data) => {
    if (planets.length < 10) planets.push(data);
  })
  .on("error", (error) => {
    console.log(error, "errr");
  })
  .on("end", () => {
    console.log(planets.length, "final result");
  });

module.exports = {
  planets,
};
