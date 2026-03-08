const mongoose = require('mongoose');
require('dotenv').config({ quiet: true });

async function verify() {
    console.log('--- DB VERIFICATION START ---');
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) {
            console.log('Error: MONGO_URI is not defined in environment.');
            process.exit(1);
        }
        console.log('Using URI (sanitized):', uri.replace(/:([^@]+)@/, ':****@').replace(/@[^/]+/, '@****'));

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log('Connected successfully to:', mongoose.connection.name);
        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        console.log('Collections count:', collections.length);
        if (collections.length > 0) {
            console.log('Sample collection:', collections[0].name);
        }
        console.log('--- DB VERIFICATION SUCCESS ---');
        process.exit(0);
    } catch (err) {
        console.error('--- DB VERIFICATION FAILURE ---');
        console.error('Error Name:', err.name);
        console.error('Error Message:', err.message);
        if (err.reason) {
            console.error('Reason:', JSON.stringify(err.reason, null, 2));
        }
        process.exit(1);
    }
}

verify();
