const User = require("../models/User");

// Register User
exports.register = async (req, res) => {

    try {

        const user = new User(req.body);

        await user.save();

        res.status(201).json({
            message: "Registration Successful",
            user
        });

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

};

// Login User
exports.login = async (req, res) => {

    const { email, password } = req.body;

    try {

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        if (user.password !== password) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        res.json({
            message: "Login Successful",
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get All Users
exports.getUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Delete User
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({
            message: "User Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};