import{readFileSync as R,writeFileSync as W,readdirSync as D}from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env,F=D(I)[0]
let r=(R(I+"/"+F)+"").slice(0,-1).split`\n`.map(s=>[s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0)),s])
r.sort(([a],[b])=>a<b?-1:a>b)
W(O+"/"+F.slice(0,-2)+"out",r.map(x=>x[1]).join`\n`+"\n")
