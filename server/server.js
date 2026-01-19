const express = require("express");
const { dbConnect } = require("./db");

const app = express();

const SERVER_PORT = 54325;

app.use(express.json());

function serverPortInit(port) {
  let server = app.listen(port);

  server.on("listening", () => {
    console.log(`✅ server listening on -> {port}`);
  });

  server.on("error", (error) => {
    console.error("❌ port error!\n", error);
    process.exit(1);
  });
}

async function startServer() {
  try {
    await dbConnect();
    serverPortInit(SERVER_PORT);
  } catch (error) {
    console.error("❌ Server startup error!\n", error);
  }
}

startServer();
