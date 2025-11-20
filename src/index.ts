import GhostAdminAPI from '@tryghost/admin-api'
import * as z from 'zod'

const UPDATED = "updated_at"
const ADMIN_API_KEY = '6907de67093f59ea31ce4aba:2294adc35e48bccf06b3c7fb4889aad47ce5a3f16ea3d4bcc22e887690015c35'
const URL = 'http://localhost:2368'
const VERSION = "v6.0"

// const result = await api.posts.edit({
//   id: '6907f0ac093f59ea31cee716',
//   title: 'fixture 1762128044563',
//   updated_at: '2025-11-03T00:00:44.000Z',
//   lexical: "{\"root\":{\"children\":[{\"children\":[{\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\",\"text\":\"Hello, sunday star world! 👋\",\"type\":\"extended-text\",\"version\":1}],\"direction\":\"ltr\",\"format\":\"\",\"indent\":0,\"type\":\"paragraph\",\"version\":1}],\"direction\":\"ltr\",\"format\":\"\",\"indent\":0,\"type\":\"root\",\"version\":1}}"
// } as any )

// console.log(result)


/*
// page 1
const result = await api.posts.browse({
  limit: 10,
})

console.log(result)

//page 2
const result2 = await api.posts.browse({
    limit: 1,
    page: 2
});
*/

//console.log(result.map(r => r.title))


import express from 'express'
import { ReplaceRequestSchema } from './types.js'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Welcome to the Ghost name replacer!')
})

/* Keeping the URL simple since I'm not sure if this will be
   used to replace strings in posts or to update a Ghost site's
   name in general
*/
app.put('/replace', express.json(), (req, res) => {
  const { admin_api_key, new_name } = req.body

  const parsed = ReplaceRequestSchema.safeParse(req.body)
  if (!parsed.success) {
    console.log(parsed.error)
    res.send(parsed.error)
  } else {
    res.send('success')
  }

  /*
  const GHOST_API = new GhostAdminAPI({
    url: URL,
    key: ADMIN_API_KEY,
    version: VERSION,
  });
  res.send('hooray')
  */
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})