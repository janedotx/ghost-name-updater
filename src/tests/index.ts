import Database from 'better-sqlite3';
import GhostAdminAPI from '@tryghost/admin-api'
import * as assert from 'node:assert';


const ADMIN_API_KEY = '6907de67093f59ea31ce4aba:2294adc35e48bccf06b3c7fb4889aad47ce5a3f16ea3d4bcc22e887690015c35'

const DB = new Database(
  `/Users/jane/code/ghost/ghost-app/content/data/ghost-local.db`, 
  { verbose: console.log })


async function setup() {
  console.log(DB.prepare('delete from posts;').run())
  const result = DB.prepare('select count(*) from posts;')
    .get() as unknown as { [k: string]: number }
  assert.equal(result['count(*)'], 0)

  const api = new GhostAdminAPI({
    url: 'http://localhost:2368',
    key: ADMIN_API_KEY,
    version: "v6.0",
  });

  for (let i = 0; i < 10_000; i++) {
    await api.posts.add({
      title: `fixture ${Date.now()}`,
      lexical: `{"root":{"children":
        [{"children":[{"detail":0,"format":0,"mode":"normal",
        "style":"","text":"Hello, The Sunday Star! 👋","type":"extended-text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}`,
      status: "published"
    })
  }
  

}

  assert.equal(0, 0)
  assert.equal(1, 0)
//await setup()