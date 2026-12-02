import initSqlJs from 'sql.js';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createApp } from './app';
const SQL=await initSqlJs(); mkdirSync('data',{recursive:true}); const path='data/dev.sqlite'; const db=existsSync(path)?new SQL.Database(readFileSync(path)):new SQL.Database(); db.run(readFileSync('schema.sql','utf8'));
const adapter={all:async(s:string,p:any[]=[])=>{const st=db.prepare(s);st.bind(p);const rows:any[]=[];while(st.step())rows.push(st.getAsObject());st.free();return rows},get:async(s:string,p:any[]=[])=>{const st=db.prepare(s);st.bind(p);const row=st.step()?st.getAsObject():null;st.free();return row},run:async(s:string,p:any[]=[])=>{db.run(s,p);writeFileSync(path,Buffer.from(db.export()))}};
export default createApp(adapter);
