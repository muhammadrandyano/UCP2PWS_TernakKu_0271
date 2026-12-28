require('dotenv').config();

const express = require('express');
const sequelize = require('./config/database');
const { User, Hewan } = require('./models');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const hewanRoutes = require('./routes/hewan.routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));