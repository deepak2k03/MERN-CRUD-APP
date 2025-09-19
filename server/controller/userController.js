import User from "../model/userModel.js";

export const create = async (req, res) => {
    try {
        const { email } = req.body;
        const userExists = await User.findOne({ email: email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        const newUser = await User.create(req.body);
        res.status(200).json({ message: "User created successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        if(!userData||userData.length===0){
            return res.status(404).json({message: "No users found"});
        }
        res.status(200).json(userData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const UserExists = await User.findById(id);
        if(!UserExists){
            return res.status(404).json({message: "User not found"});
        }
        res.status(200).json(UserExists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const UserExists = await User.findById(id);
        if(!UserExists){
            return res.status(404).json({message: "User not found"});
        }
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {new: true}); 
        // res.status(200).json(updatedUser);
        res.status(200).json({ message: "User updated successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const UserExists = await User.findById(id);
        if(!UserExists){
            return res.status(404).json({message: "User not found"});
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({message: "User deleted successfully"});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};