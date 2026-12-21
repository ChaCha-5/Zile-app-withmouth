"""Rebuild the single-file edition. Standard Python 3 only."""
from pathlib import Path
import re,base64,json,mimetypes
root=Path(__file__).resolve().parent
def data(p):
    return 'data:'+mimetypes.guess_type(p.name)[0]+';base64,'+base64.b64encode(p.read_bytes()).decode()
html=(root/'index.html').read_text(encoding='utf-8')
html=re.sub(r'  <link rel="(manifest|apple-touch-icon)"[^>]*>', '', html)
html=re.sub(r'href="(\./icons/[^"]+)"',lambda m:'href="'+data(root/m.group(1))+'"',html)
html=re.sub(r'<link rel="stylesheet" href="([^"]+)" />',lambda m:'<style>\n'+(root/m.group(1)).read_text(encoding='utf-8')+'\n</style>',html)
assets={'./images/'+p.name:data(p) for p in sorted((root/'images').iterdir()) if p.is_file() and not p.name.startswith('screenshot-')}
table="""(function(){
  const assets=ASSETS;
  // Keep image references short when rendering study cards and chapter lists repeatedly.
  if(typeof Blob==='function' && typeof URL!=='undefined' && URL.createObjectURL){
    for(const [key,uri] of Object.entries(assets)){
      const comma=uri.indexOf(','),raw=atob(uri.slice(comma+1));
      const bytes=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      assets[key]=URL.createObjectURL(new Blob([bytes],{type:uri.slice(5,uri.indexOf(';'))}));
    }
  }
  for (const t of window.ZileTiers)for(const c of t.chapters){
    c.banner=assets[c.banner];
    for(const l of c.levels) for(const item of l.items)if(item.art)item.art=assets[item.art];
  }
  for(const story of window.ZileStories)story.banner=assets[story.banner];
})();""".replace('ASSETS',json.dumps(assets,separators=(',',':')))
def script(m):
    src=m.group(1)
    js=(root/src).read_text(encoding='utf-8')
    if src.endswith('/app.js'):
        js=js[:js.index("  if ('serviceWorker' in navigator")] +"  swStatus = 'file';\n"+js[js.index("  window.addEventListener('beforeinstallprompt'"):]
    if src.endswith('/curriculum.js'):
        js=table+'\n'+js
    assert '</script' not in js.lower()
    return '<script>\n'+js+'\n</script>'
html=re.sub('<script src="([^"]+)"></script>',script,html)
assert not re.search(r'<(?:script|link) [^>]*(?:src|href)="\./',html)
(root.parent/'Zile-Chinese-3.0.1.html').write_text(html,encoding='utf-8')
