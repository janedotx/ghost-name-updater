import Database from 'better-sqlite3';

const DB = new Database(
  `/Users/jane/code/ghost/ghost-app/content/data/ghost-local.db`, 
  { verbose: console.log })


function setup() {
  console.log(DB.prepare('select count(*) from posts;').get())
  console.log(DB.prepare('delete from posts;').run())
  console.log(DB.prepare('select count(*) from posts;').get())
}

setup()