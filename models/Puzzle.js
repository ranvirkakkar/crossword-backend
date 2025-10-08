const mongoose = require('mongoose');

const clueSchema = new mongoose.Schema({
    direction: { type: String, required: true, enum: ['across', 'down'] },
    number: { type: Number, required: true },
    clue: { type: String, required: true },
    row: { type: Number, required: true, min: 0 },
    col: { type: Number, required: true, min: 0 },
    length: { type: Number, required: true, min: 1 }
}, { _id: false });

const puzzleSchema = new mongoose.Schema({
    publishDate: {
        type: Date,
        required: true,
        unique: true
    },
    grid: [[{ type: String, required: true }]],
    clues: [clueSchema]
});

const Puzzle = mongoose.model('Puzzle', puzzleSchema);

module.exports = Puzzle;