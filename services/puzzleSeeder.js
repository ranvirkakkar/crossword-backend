const Puzzle = require('../models/Puzzle');
const BASE_PUZZLES = require('../scripts/prepareBasePuzzles.js');

const MS_IN_DAY = 24 * 60 * 60 * 1000;
const BASELINE_DATE = new Date('2024-01-01T00:00:00Z'); 
const PUZZLES_PER_DAY = 3;
const SLOT_HOURS = [0, 8, 16]; 

const normaliseDate = (date) => {
  const normalised = new Date(date);
  normalised.setUTCHours(0, 0, 0, 0);
  return normalised;
};

const getSlotHour = (slotIndex) => {
  return SLOT_HOURS[slotIndex] || 0;
};

const getTemplateForSlot = (baseDate, slotIndex) => {
  const normalised = normaliseDate(baseDate);
  const diffDays = Math.floor((normalised - BASELINE_DATE) / MS_IN_DAY);
  const sequenceIndex = diffDays * PUZZLES_PER_DAY + slotIndex;
  const index = sequenceIndex % BASE_PUZZLES.length;
  return BASE_PUZZLES[index];
};

async function createPuzzleIfMissing(baseDate, slotIndex) {
  const normalisedDate = normaliseDate(baseDate);
  const slotDate = new Date(normalisedDate);
  slotDate.setUTCHours(getSlotHour(slotIndex), 0, 0, 0);

  const existing = await Puzzle.findOne({ publishDate: slotDate });
  if (existing) {
    return { created: false };
  }

  const template = getTemplateForSlot(normalisedDate, slotIndex);
  const puzzle = new Puzzle({
    publishDate: slotDate,
    grid: template.grid,
    clues: template.clues
  });

  await puzzle.save();
  return { created: true };
}

async function ensureFuturePuzzles(daysAhead = 7) {
  const today = normaliseDate(new Date());
  let createdCount = 0;

  for (let offset = 0; offset <= daysAhead; offset++) {
    const targetDate = new Date(today);
    targetDate.setUTCDate(today.getUTCDate() + offset);

    for (let slot = 0; slot < PUZZLES_PER_DAY; slot += 1) {
      const { created } = await createPuzzleIfMissing(targetDate, slot);
      if (created) {
        createdCount += 1;
      }
    }
  }
  console.log(`Finished seeding. ${createdCount} new puzzle(s) created.`);
  return { created: createdCount };
}

async function resetAndSeedFuturePuzzles(daysAhead = 7) {
  console.log('Clearing all existing puzzles from the database...');
  await Puzzle.deleteMany({});
  console.log('Database cleared.');
  const result = await ensureFuturePuzzles(daysAhead);
  return result;
}

module.exports = {
  ensureFuturePuzzles,
  resetAndSeedFuturePuzzles
};