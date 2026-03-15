const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({ where : { email }});

        if (!user) {
            return res.status(401).json({ message : 'Email atau password salah' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message : 'Email atau password salah '});
        }

        const token = jwt.sign(
            { id : user.id, email : user.email },
            process.env.JWT_SECRET,
            { expiresIn : '1d' }
        );

        res.json({ token, user : { id : user.id, name : user.name, email : user.email } });
    } catch (err) {
        console.error(err);           
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { login };