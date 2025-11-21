const bcrypt = require("bcrypt");

const password = "mySecurePassword";

// Generate salt (sync)
const salt = bcrypt.genSaltSync(10);

// Hash password (sync)
const hashedPassword = bcrypt.hashSync(password, salt);

console.log("Password:", password);
console.log("Salt:", salt);
console.log("Synchronous Hashed Password:", hashedPassword);
