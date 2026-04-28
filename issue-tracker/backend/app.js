const express = require('express');
const cors = require('cors');
const issuesRouter = require('./routes/issues');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/issues', issuesRouter);

if (require.main === module) {
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`Issue tracker backend listening on port ${port}`);
  });
}

module.exports = app;
