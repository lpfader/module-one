const express = require('express');
const app = express();
const courseRoutes = require('./routes/courseRoutes');

app.use(express.json());
app.use('/courses', courseRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
