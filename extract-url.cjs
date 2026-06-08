import https from 'https';
https.get('https://ibb.co/ymc5C6GZ', (resp) => {
  let data = '';
  resp.on('data', (chunk) => { data += chunk; });
  resp.on('end', () => {
    const match = data.match(/https:\/\/i\.ibb\.co\/[^"']+/g);
    console.log(match ? match[0] : 'not found');
  });
}).on("error", (err) => { console.log("Error: " + err.message); });
