import {cpSync,existsSync,mkdirSync,readFileSync,rmSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const list=JSON.parse(readFileSync('edition-files.json','utf8'))
for (const [name,hash] of Object.entries(list)){
 if(!existsSync(name))throw new Error('Missing '+name)
 if(hash && createHash('sha256').update(readFileSync(name)).digest('hex')!==hash)throw new Error('Review changed file before publication '+name)
}
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
cpSync('public','dist',{recursive:true})
cpSync('edition','dist',{recursive:true})
