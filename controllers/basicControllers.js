const registerUser = async (req, res) => {

    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(400).json({
            error: "A user with this email already exists"
        });
    }

    const user = new User({
        username,
        email,
        password
    });

    await user.save();

    res.status(201).json({
        message: "User created"
    });
};