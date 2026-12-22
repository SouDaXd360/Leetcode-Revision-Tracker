const express = require('express');
const problemRoutes = require('./routes/problem.routes');
const authRoutes = require('./routes/auth.routes');
const cookieParser = require('cookie-parser');
const userProblemRoute = require('./routes/userProblem.route')

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send("LeetCode Revision Tracker API is running");
});

app.use('/api/problems', problemRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user-problems',userProblemRoute);

module.exports = app;