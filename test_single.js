const mongoose = require('mongoose');
require('dotenv').config({ quiet: true });

async function verify() {
    console.log('--- SINGLE NODE DB VERIFICATION START ---');
    try {
        const uri = 'mongodb://archana_dbuser:dontforget@ac-v25cqa8-shard-00-02.fox2alt.mongodb.net:27017/Bazaar?authSource=admin&ssl=true';
        console.log('Testing single node connection...');

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000,
        });

        console.log('Connected successfully to:', mongoose.connection.name);
        console.log('--- SUCCESS ---');
        process.exit(0);
    } catch (err) {
        console.error('--- FAILURE ---');
        console.error(err.message);
        process.exit(1);
    }
}

verify();
