let users = [];
let idCounter = 1;

// GET all users
const getUsers = (req, res) => {
    res.json({
        message: "Users fetched successfully",
        time: new Date(),
        data: users
    });
};

// POST add user
const addUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.json({
            message: "Name and email required",
            time: new Date()
        });
    }

    const exists = users.find(u => u.email === email);
    if (exists) {
        return res.json({
            message: "Email already exists",
            time: new Date()
        });
    }

    const newUser = {
        id: idCounter++,
        name,
        email
    };

    users.push(newUser);

    res.json({
        message: "User added successfully",
        time: new Date(),
        data: newUser
    });
};

// DELETE user
const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted successfully",
        time: new Date()
    });
};

// BONUS: GET single user
const getUserById = (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    res.json({
        message: "User fetched",
        time: new Date(),
        data: user
    });
};

module.exports = {
    getUsers,
    addUser,
    deleteUser,
    getUserById
};