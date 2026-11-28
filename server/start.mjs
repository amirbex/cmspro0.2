import {spawn} from 'node:child_process';
const demo=process.env.ATOZ_DEMO==='1';
const api=spawn(process.execPath,['server/api.mjs'],{stdio:'inherit',env:process.env});
const vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--config','vite.config.js'],{stdio:'inherit',env:process.env});
let done=false;
function stop(code=0){if(done)return;done=true;api.kill();vite.kill();setTimeout(()=>process.exit(code),150).unref()}
api.on('exit',code=>{if(!done){console.error('API server stopped');stop(code||1)}});
vite.on('exit',code=>{if(!done){console.error('Web server stopped');stop(code||1)}});
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
if(demo) console.warn('DEMO MODE: preview exposed; do not enter real API keys.');
