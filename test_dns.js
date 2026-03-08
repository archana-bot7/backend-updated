const dns = require('dns');
const host = '_mongodb._tcp.bazaar.fox2alt.mongodb.net';

console.log('--- System Info ---');
console.log('Node Version:', process.version);
console.log('Platform:', process.platform);

console.log('\n--- Testing Google.com ---');
dns.lookup('google.com', (err, address) => {
    if (err) console.error('google.com lookup failed:', err);
    else console.log('google.com address:', address);

    console.log('\n--- Testing SRV (System DNS) ---');
    dns.resolveSrv(host, (err, addresses) => {
        if (err) {
            console.error('SRV Resolution Failed:', err);
        } else {
            console.log('SRV Resolution Success:', JSON.stringify(addresses, null, 2));
        }

        console.log('\n--- Testing TXT (System DNS) ---');
        dns.resolveTxt('bazaar.fox2alt.mongodb.net', (err, records) => {
            if (err) {
                console.error('TXT Resolution Failed:', err);
            } else {
                console.log('TXT Resolution Success:', records);
            }
            process.exit(0);
        });
    });
});
