const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function registerUser(req, res, next) {
    try {
        const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
        username: username,
        email: email,
        password: hashedPassword
    });
    res.status(201).json({
    message: "User registered successfully",
    id: newUser._id,
    username: newUser.username}
);}
    catch (error) {
        next(error);
    }
}
async function loginUser(req, res, next){
    try {
            const email = req.body.email;
    const password = req.body.password;
    const user = await User.findOne({ email: email });
    if (!user) {
        return res.status(401).json({
        message: "Invalid email or password"});
    }else {
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
            message: "Invalid email or password"});
        }else {
            const token = jwt.sign({ userId: user._id }  , process.env.JWT_SECRET  , { expiresIn: "1h" }  );
            res.status(200).json({
            message: "Login successful",
            token: token,
            username: user.username});
        }
    }}
    catch (error) {
        next(error);
    }
}
module.exports = { registerUser, loginUser };
