const express = require("express");
const app = express();
const friendRoutes = require("./routes/friendRoutes");

app.use(express.json());
app.use("/", friendRoutes);

const PORT = 1882;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});