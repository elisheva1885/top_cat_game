const userService = require("../services/userServices");
const { validateUser } = require("../models/user");

async function createUser(req, res) {
    const validBody = validateUser(req.body);
    if (validBody.error)
        return res.status(400).json(validBody.error.details);

    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error", err });
    }
}


const updateUserScore = async (req, res) => {
    try {
        const id = req.params.id;
        const { score } = req.body;
        if (typeof score !== "number")
            return res.status(400).json({ msg: "Score must be a number" });

        const user = await userService.updateUserScore(id, score);
        if (!user)
            return res.status(404).json({ msg: "User not found" });

        res.status(200).json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error", err });
    }
}

const getTopUsers = async (req, res) => { 
    try {
        const n = parseInt(req.params.n) || 10; 
        const users = await userService.getTopUsers(n);
        res.status(200).json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error", err });
    }
 }
const getBelowUsers = async (req, res) => { 
    try {
        const n = parseInt(req.params.n) || 10; 
        const users = await userService.getBelowUsers(n);
        res.status(200).json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Server error", err });
    }
 }


 const getUsersTopAndBelowUser = async(req, res)=> {
    const { id } = req.params;
    const data = await userService.getUsersTopAndBelowUser(id);
    if (!data) return res.status(404).json({ msg: "User not found" });
    res.json(data);
  }

  module.exports = {
    createUser,
    updateUserScore,
    getTopUsers,
    getBelowUsers,
    getUsersTopAndBelowUser
};