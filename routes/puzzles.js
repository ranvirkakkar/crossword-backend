const router = require('express').Router();
let Puzzle = require('../models/Puzzle');
const { PUZZLES_PER_DAY } = require('../services/puzzleSeeder');

router.post('/add', async (req, res) => {
    if (req.body.secret !== process.env.ADMIN_SECRET_KEY) {
        return res.status(401).json({ msg: 'Unauthorized: Invalid secret key.' });
    }

    try {
        const { publishDate, grid, clues } = req.body;

        if (!publishDate || !grid || !clues) {
            return res.status(400).json({ msg: 'Please enter all required fields for the puzzle.' });
        }

        const newPuzzle = new Puzzle({
            publishDate: new Date(publishDate),
            grid,
            clues
        });

        const puzzle = await newPuzzle.save();
        res.status(201).json({ msg: 'Puzzle added successfully!', puzzle });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error: Could not save the puzzle.');
    }
});

router.get('/daily', async (req, res) => {
    try {
        const now = new Date();

        const startOfToday = new Date();
        startOfToday.setUTCHours(0, 0, 0, 0);

        const endOfToday = new Date(startOfToday);
        endOfToday.setUTCDate(startOfToday.getUTCDate() + 1);

        const puzzles = await Puzzle.find({
            publishDate: {
                $gte: startOfToday,
                $lt: endOfToday,
                $lte: now
            }
        })
            .sort({ publishDate: 1 })
            .lean();

        if (!puzzles.length) {
            return res.status(404).json({ msg: "Today's puzzles are not available yet. Please check back later!" });
        }

        const annotated = puzzles.map((puzzle, index) => ({
            ...puzzle,
            slot: index
        }));

        if (annotated.length < PUZZLES_PER_DAY) {
            console.warn(`Daily puzzle request returned ${annotated.length} of ${PUZZLES_PER_DAY} expected puzzles.`);
        }

        res.json(annotated);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error: Could not fetch the daily puzzle.');
    }
});

module.exports = router;