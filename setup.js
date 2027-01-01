// server/.env banata hai (agar pehle se na ho)
const fs = require('node:fs');
const crypto = require('node:crypto');
const file = 'server/.env';
if (!fs.existsSync(file)) {
  const random = n => crypto.randomBytes(n).toString('hex');
  fs.writeFileSync(file, `MONGODB_URI=mongodb://127.0.0.1:27017/pakcodder\nJWT_SECRET=${random(48)}\nADMIN_PASSWORD=${random(8)}\nPORT=5000\n`);
  console.log('server/.env ban gayi. Admin password us file mein hai.');
}
