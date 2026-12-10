f=require('fs')
f.writeFileSync((p='/input/'+f.readdirSync('/input')).replace(/in/g,'out'),f.readFileSync(p,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))