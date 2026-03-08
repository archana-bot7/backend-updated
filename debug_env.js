require('dotenv').config();
console.log('MONGO_URI:', process.env.MONGO_URI);
console.log('Type:', typeof process.env.MONGO_URI);
console.log('Length:', process.env.MONGO_URI ? process.env.MONGO_URI.length : 0);
