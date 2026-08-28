const express = require("express");

const app = express();
const PORT = process.env.PORT || 4500;
const INSTANCE_ID = process.env.INSTANCE_ID || "unknown";

app.get("/", (req, res) => {
  res.json({
    message: "Hello from the load balancer demo",
    instance: INSTANCE_ID,
  });
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(PORT, () => {
  console.log(`Instance ${INSTANCE_ID} listening on port ${PORT}`);
});
