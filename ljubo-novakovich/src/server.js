const { createApp } = require("./app");

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

function start() {
  const app = createApp();

  app.listen(PORT, () => {
    console.log(`API escuchando en http://localhost:${PORT}`);
  });
}

start();
