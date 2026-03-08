const dns = require('dns');
dns.setServers(['8.8.8.8']);

const host = '_mongodb._tcp.bazaar.fox2alt.mongodb.net';
const domain = 'bazaar.fox2alt.mongodb.net';

console.log('--- START ---');
dns.resolveSrv(host, (err, srvRecords) => {
    if (err) {
        console.log('SRV_ERROR:', err.message);
        return;
    }

    console.log('NODES:');
    srvRecords.forEach(r => console.log(`${r.name}:${r.port}`));

    dns.resolveTxt(domain, (err, txtRecords) => {
        if (err) {
            console.log('TXT_ERROR:', err.message);
            return;
        }

        console.log('TXT:');
        console.log(txtRecords.flat().join('&'));
        console.log('--- END ---');
        process.exit(0);
    });
});
