import { cookieOptions } from "../config/config.js";
import { loginUser, registerUser } from "../services/auth.service.js";

export const register_user = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const { token, user } = await registerUser(name, email, password);
        res.cookie('accessToken', token, cookieOptions);
        res.status(200).json({ user, message: "Registration Successful" });
    } catch (err) {
        res.status(400).json({ message: err.message || "Registration failed" });
    }
};

export const login_user = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { token, user } = await loginUser(email, password);
            res.cookie('accessToken', token, cookieOptions);
            res.status(200).json({ user, message: "Login Successful" });
    } catch (err) {
        res.status(401).json({ message: err.message || "Login failed" });
    }
};

export const logout_user = async (req, res) => {
    try {
        res.cookie('accessToken', '');
        res.status(200).json({ message: "Logout Successful" });
    } catch (err) {
        res.status(401).json({ message: err.message || "Logout failed" });
    }
};

export const get_curr_user = async (req, res) => {
    // req.user should be set by auth middleware
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    
    res.status(200).json({ user: req.user });
};