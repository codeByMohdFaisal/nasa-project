const { planets } = require("../models/planets");

function httpGetAllPlanets(req, res) {
  res.send(planets);
}

module.exports = {
  httpGetAllPlanets,
};
