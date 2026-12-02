import { createApp } from './app'; import { d1 } from './db';
export default {fetch(req:Request,env:any){return new URL(req.url).pathname.startsWith('/api/')?createApp(d1(env.DB)).fetch(req,env):env.ASSETS.fetch(req)}};
