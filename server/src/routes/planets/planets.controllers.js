const { planets } = require("../../models/planets.model");

function httpGetAllPlanets(req, res) {
  res.send(planets);
}

module.exports = {
  httpGetAllPlanets,
};
