const app = require('./app');

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`SmartLoad API running on port ${PORT}`);
});
