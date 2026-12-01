const express = require("express");
const cors = require("cors");
const { planetsRouter } = require("./routes/planets/planets");

const PORT = 8080;

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use("/v1/planets", planetsRouter);

app.listen(PORT, () => {
  console.log(`Server is started on the port ${PORT}`);
});
