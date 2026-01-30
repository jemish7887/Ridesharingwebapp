const userModel = require("../models/user.model");

module.exports.createUser = async ({
    firstname, lastname, email, password
}) => {
    if (!firstname || !email || !password) {
        throw new Error("First name, email, and password are required");
    }

    const user = await userModel.create({
        firstName: firstname,
        lastName: lastname || "",
        email,
        password
    });

    // Fetch the user without password field
    const userWithoutPassword = await userModel.findById(user._id).select('-password');

    return userWithoutPassword;
};