const express = require("express");
const cors = require("cors");

const teamsRoute = require("./routes/teams");
const connectionsRoute = require("./routes/connections");

const nodePositionsRoute =
  require("./routes/nodePositions");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/teams", teamsRoute);
app.use("/api/connections", connectionsRoute);
app.use(
  "/api/nodepositions",
  nodePositionsRoute
);

app.get("/", (req, res) => {
  res.send("Org Chart API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

