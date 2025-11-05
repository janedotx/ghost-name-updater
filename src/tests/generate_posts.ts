import GhostAdminAPI from '@tryghost/admin-api'
const ADMIN_API_KEY = '6907de67093f59ea31ce4aba:2294adc35e48bccf06b3c7fb4889aad47ce5a3f16ea3d4bcc22e887690015c35'

const api = new GhostAdminAPI({
  url: 'http://localhost:2368',
  key: ADMIN_API_KEY,
  version: "v6.0",
});

async function f() {}

//for (let i = 0; i < 10_000; i++) {
  const result = await api.posts.add({
    title: `fixture ${Date.now()}`,
    lexical: `{"root":{"children":
    [{"children":[{"detail":0,"format":0,"mode":"normal",
    "style":"","text":"Hello, sunday star! 👋","type":"extended-text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}`,
    status: "published"
  })
  
//  console.log(result)
//}

