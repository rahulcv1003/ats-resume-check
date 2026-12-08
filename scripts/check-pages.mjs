import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const build = env => {
 const result = spawnSync(process.execPath,['scripts/build-pages.mjs'],{env:{...process.env,...env},encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
};
try {
 build({BASE_PATH:'/ats-resume-check/',SITE_URL:'https://rahulcv1003.github.io/ats-resume-check'});
 for(const route of ['', 'pricing/', 'blog/', 'strategy/']) {
  const html=await fs.readFile('dist/'+route+'index.html','utf8');
  const urls=[...html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)].map(m=>m[1]);
  assert(urls.length>5);
  assert(urls.every(url=>url.startsWith('/ats-resume-check/')), 'Unprefixed link in '+route);
  const map=JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);
  assert(map.imports['/ats-resume-check/paths.js']);
  assert(html.includes('https://rahulcv1003.github.io/ats-resume-check/'+route));
 }
 const sitemap=await fs.readFile('dist/sitemap.xml','utf8');
 assert(sitemap.includes('https://rahulcv1003.github.io/ats-resume-check/strategy/'));
 console.log('Passed: GitHub Pages subpath links, imports, canonicals, sitemap; root build restored.');
} finally {
 build({BASE_PATH:'/',SITE_URL:''});
}
