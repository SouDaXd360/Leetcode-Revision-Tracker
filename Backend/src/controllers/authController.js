const userModel = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;
    
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Username, email, and password are required." });
        }
    
        const isDuplicate = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        })
    
        if(isDuplicate) {
            return res.status(409).json({ message: "Username or email already exists." });
        }
    

        const hashedPassword = await bcrypt.hash(password, 10);
    
        const newUser = new userModel({
            username,
            email,
            password: hashedPassword
        });
    
        const savedUser = await newUser.save();

        res.status(201).json({ message: "User registered successfully",  user: { id: savedUser._id, username: savedUser.username, email: savedUser.email } });
        
    } catch (error) {
        if(error.code === 11000) {
            return res.status(409).json({ message: "Username or email already exists." });
        }
        console.error("Error registering user:", error);
        res.status(500).json({ message: "Error registering user"});
    }

}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const token = jwt.sign({
            userId: user._id,
        },process.env.JWT_SECRET, { expiresIn: '1h' });

        res.cookie(
            'token',token,{
                httpOnly: true,
                secure: false,
                sameSite: 'lax',
                maxAge: 3600000,

            }
        )
        res.status(200).json({ message: "Login successful", user:{'userId':user._id,'username':user.username , 'email':user.email} });

    }catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: "Error logging in user"});
    }
}

module.exports = {
    registerUser,
    loginUser
};