#!/bin/bash
cd "$(dirname "$0")"
{ head -n 9 head.html; cat part*.js; echo '</script></body></html>'; } > index.html
node -e "const s=require('fs').readFileSync('index.html','utf8');const js=s.split('<script>')[1].split('</script>')[0];new Function(js);console.log('ok',s.length)"
