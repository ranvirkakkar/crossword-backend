require('dotenv').config();
const mongoose = require('mongoose');
const { resetAndSeedFuturePuzzles } = require('./services/puzzleSeeder');

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding...');

        const { created } = await resetAndSeedFuturePuzzles(7);
        console.log(`Database has been seeded with ${created} puzzle(s).`);

    } catch (err) {
        console.error('Seeding error:', err);
    } finally {
        await mongoose.connection.close();
        console.log('MongoDB connection closed.');
    }
};

seedDB();