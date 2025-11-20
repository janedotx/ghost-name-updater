import * as util from "node:util"
import { exec } from "node:child_process"

import Database from 'better-sqlite3';
import GhostAdminAPI from '@tryghost/admin-api'
import * as assert from 'node:assert';

const promisifiedExec = util.promisify(exec)


const ADMIN_API_KEY = '6907de67093f59ea31ce4aba:2294adc35e48bccf06b3c7fb4889aad47ce5a3f16ea3d4bcc22e887690015c35'

const DB_PATH = `/Users/jane/code/ghost/ghost-app/content/data/ghost-local.db`
const DB = new Database(DB_PATH, 
  { verbose: console.log })

async function setup() {
  // for some reason, i can delete all the rows in the post
  // table in sqlite3, but not through better-sqlite3.
  // i was able to create a little table, insert some data,
  // and delete all the rows just fine through better-sqlite3
  await promisifiedExec(`sqlite3 ${DB_PATH} 'delete from posts;'`)
  // DB.exec('CREATE TABLE IF NOT EXISTS janetest (col1 TEXT);')
  // DB.exec(`insert into janetest (col1) values ('asdf');`)
  // DB.exec(`delete from janetest`)
//  DB.exec('DELETE FROM posts;')
  const result = DB.prepare('select count(*) from posts;')
    .get() as unknown as { [k: string]: number }
  assert.equal(result['count(*)'], 0)

//  /*
  const api = new GhostAdminAPI({
    url: 'http://localhost:2368',
    key: ADMIN_API_KEY,
    version: "v6.0",
  });

  //for (let i = 0; i < 20; i++) {
  for (let i = 0; i < 2; i++) {
    console.log(i)
    await api.posts.add({
      title: `fixture ${Date.now()}`,
      lexical: `{"root":{"children":
        [{"children":[{"detail":0,"format":0,"mode":"normal",
        "style":"","text":"Hello, The Sunday Star! 👋","type":"extended-text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}`,
      status: "published"
    })
  }
    //*/
}


/*
async function lsExample() {
  const { stdout, stderr } = await promisifiedExec('ls');
  console.log('stdout:', stdout);
}
await lsExample();
*/
await setup()