// Ganti dengan logikamu. Rahasia simpan di Settings > Secrets, jangan di file.
const fs=require('fs');
fs.mkdirSync('data',{recursive:true});
fs.writeFileSync('data/status.json',JSON.stringify({diperbarui:new Date().toISOString()}));
