const express = require("express");
const router = express.Router();

const {
    getUsers,
    addUser,
    deleteUser,
    getUserById
} = require("../controllers/userController");

// Routes
router.get("/", getUsers);
router.post("/", addUser);
router.delete("/:id", deleteUser);
router.get("/:id", getUserById); // bonus

module.exports = router;