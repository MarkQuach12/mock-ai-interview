const app = require('./app');

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Issue tracker backend listening on port ${port}`);
});
