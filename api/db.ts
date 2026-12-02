export type DB = { all:(sql:string,params?:unknown[])=>Promise<any[]>; get:(sql:string,params?:unknown[])=>Promise<any>; run:(sql:string,params?:unknown[])=>Promise<void> };
export function d1(db:any):DB { return {all:async(s,p=[]) => (await db.prepare(s).bind(...p).all()).results, get:async(s,p=[])=>db.prepare(s).bind(...p).first(),run:async(s,p=[])=>{await db.prepare(s).bind(...p).run()}} }
