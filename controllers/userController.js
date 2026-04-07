const getUser = (req, res) => {
    res.send("User data fetched successfully ✅");
};

const createUser = (req, res) => {
    res.send("User created successfully ✅");
};

module.exports = { getUser, createUser };