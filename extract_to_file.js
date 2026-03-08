const dns = require('dns');
const fs = require('fs');
dns.setServers(['8.8.8.8']);

const host = '_mongodb._tcp.bazaar.fox2alt.mongodb.net';
const domain = 'bazaar.fox2alt.mongodb.net';

dns.resolveSrv(host, (err, srvRecords) => {
    let output = '';
    if (err) {
        output += `SRV_ERROR: ${err.message}\n`;
    } else {
        output += 'NODES:\n';
        srvRecords.forEach(r => output += `${r.name}:${r.port}\n`);
    }

    dns.resolveTxt(domain, (err, txtRecords) => {
        if (err) {
            output += `TXT_ERROR: ${err.message}\n`;
        } else {
            output += 'TXT:\n';
            output += txtRecords.flat().join('&') + '\n';
        }

        fs.writeFileSync('cluster_info.txt', output);
        process.exit(0);
    });
});
