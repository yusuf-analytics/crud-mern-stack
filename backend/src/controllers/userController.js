const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true, phone: true }
        });
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const createUser = async (req, res) => {
    const { name, email, phone, password } = req.body;
    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email sudah terdaftar' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await prisma.user.create({
            data: { name, email, phone, password: hashedPassword }
        });

        res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone } = req.body;
    try {
        const user = await prisma.user.update({
            where: { id: Number(id) },
            data: { name, email, phone }
        });
        res.json({ user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
    } catch (err) {
        console.error(err);
        if (err.code === 'P2025') {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        res.status(500).json({ message: 'Gagal update user' });
    }
};

const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.user.delete({ where: { id: Number(id) } });
        res.json({ message: 'User berhasil dihapus' });
    } catch (err) {
        console.error(err);
        if (err.code === 'P2025') {
            return res.status(404).json({ message: 'User tidak ditemukan' });
        }
        res.status(500).json({ message: 'Gagal hapus user' });
    }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };