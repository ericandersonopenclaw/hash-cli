#!/usr/bin/env bun
const args = process.argv.slice(2);
const input = args.join(' ') || await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});

const encoder = new TextEncoder();
const data = encoder.encode(input);
const hashBuffer = await crypto.subtle.digest('SHA-256', data);
const hashArray = Array.from(new Uint8Array(hashBuffer));
const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
console.log(hashHex);
