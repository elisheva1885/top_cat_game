const express = require("express");
const usersRouter = express.Router();
const userController = require("../controllers/userController");

usersRouter.get("/", (req,res)=>{
    return res.status(200).json({msg:"Users API is working"})
});
usersRouter.post("/", userController.createUser);
usersRouter.put("/:id/score", userController.updateUserScore);
usersRouter.get("/:n/top", userController.getTopUsers);
usersRouter.get("/:id/rankUsers", userController.getUsersTopAndBelowUser);
usersRouter.get("/:n/lowest", userController.getBelowUsers);

module.exports = usersRouter;
