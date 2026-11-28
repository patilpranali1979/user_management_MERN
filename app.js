const express = require('express');
const session = require('express-session');
const { connectDB } = require('./db');

const profileRouter = require('./router/profileRouter');
const router = require('./router/userRouter');

const app = express();

connectDB();

app.set("view engine", "ejs");
app.set("views", "./view");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "test",
    resave: false,
    saveUninitialized: false
}));

app.use("/", router);
app.use("/", profileRouter);

app.listen(4000, () => {
    console.log("running");
});