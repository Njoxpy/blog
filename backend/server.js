const express = require("express");

const app = express();

const blogRouter = require("./routes/blog.routes");
const ConnectDb = require("./config/DB");

app.use(express.json());
ConnectDb();

app.get("/", (req, res) => {
  res.status(200).json("blog api is running!");
});

app.use("/api/v1/blogs", blogRouter);

// listen port
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Listening at: http://localhost:${PORT}`);
});
