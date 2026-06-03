const express = require("express");
const app = express();

app.use(express.json());

const profileRoutes = require("./routes/profileRoutes");
app.use("/profiles", profileRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
