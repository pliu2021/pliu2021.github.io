#!/bin/zsh
cd "${0:A:h}"
url=http://127.0.0.1:43821
if /usr/bin/curl -fsS "$url/profiles" 2>/dev/null | /usr/bin/grep -q '"zh-CN"'; then
  /usr/bin/open "$url"
  exit
fi
exec /Applications/ChatGPT.app/Contents/Resources/node server.mjs
