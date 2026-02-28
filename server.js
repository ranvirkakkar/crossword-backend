require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');
const puzzleRoutes = require('./routes/puzzles');
const { ensureFuturePuzzles } = require('./services/puzzleSeeder');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = ['https://our-crossword.netlify.app', 'https://our-mini-crossword.netlify.app/', 'http://localhost:3000'
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());

mongoose.set('strictQuery', true);

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB database connection established successfully');

    try {
      const { created } = await ensureFuturePuzzles();
      if (created > 0) {
        console.log(`Seeded ${created} puzzle(s) to cover upcoming days.`);
      }
    } catch (err) {
      console.error('Initial puzzle seeding failed:', err);
    }

    cron.schedule('5 0 * * *', async () => {
      try {
        const { created } = await ensureFuturePuzzles();
        if (created > 0) {
          console.log(`Auto-seeded ${created} puzzle(s) for upcoming days.`);
        } else {
          console.log('Auto-seed job: all required puzzles already exist.');
        }
      } catch (err) {
        console.error('Auto-seed job failed:', err);
      }
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/puzzles', puzzleRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});

