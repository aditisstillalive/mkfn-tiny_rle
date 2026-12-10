fs=require('fs')
file='/input/'+fs.readdirSync('/input')
fs.writeFileSync(file.replace(/in/g,'out'),fs.readFileSync(file,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))