const express = require("express");
const { userModel, validateUser } = require("../models/user");


const createUser = async (body) => {
    let user = new userModel(body);
    return await user.save();
}

const updateUserScore = async (id, score) => {
    let user = await userModel.findByIdAndUpdate( id,{ $set: { score } }, { new: true });
    return user;
}

const getUsersTopAndBelowUser = async (id) => {
    const user = await userModel.findById(id);
    if (!user) return null;
    const higherRankedCount = await userModel.countDocuments({ score: { $gt: user.score } });
    const rank = higherRankedCount + 1;
    const topUsers = await userModel.find().sort({ score: -1 }).limit(5);
    const usersBelow = await userModel.find({ score: { $lt: user.score } })
        .sort({ score: -1 })
        .limit(5);
    return { rank, topUsers , usersBelow };
}

const getBelowUsers =async(limit = 5)=> {
    return await userModel.find().sort({ score: 1 }).limit(limit);
  }
const getTopUsers =async(limit = 100)=> {
    return await userModel.find().sort({ score: -1 }).limit(limit);
  }
  

module.exports = {
    createUser,
    updateUserScore,
    getTopUsers,
    getUsersTopAndBelowUser,
    getBelowUsers
};