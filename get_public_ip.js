const https = require('https');

https.get('https://api.ipify.org?format=json', (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        try {
            const ip = JSON.parse(data).ip;
            console.log('\n========================================');
            console.log('YOUR PUBLIC IP ADDRESS:', ip);
            console.log('========================================\n');
            console.log('Please add this IP to your MongoDB Atlas Network Access whitelist:');
            console.log('https://www.mongodb.com/docs/atlas/security-whitelist/\n');
        } catch (e) {
            console.error('Error parsing IP response:', e.message);
        }
    });
}).on('error', (err) => {
    console.error('Error fetching public IP:', err.message);
});
