const { customAlphabet } = require("nanoid");

// Allowed characters
const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Generate a 7-character code (assignment requires 6–8)
const nanoid = customAlphabet(alphabet, 7);

module.exports = nanoid;
