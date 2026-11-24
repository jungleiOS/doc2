#!/bin/bash
# 知乎回答导入：清空编辑器 → 点「导入文档」→ 选择本地 md → 校验
# 用法：scripts/publish/import-doc.sh <定稿md路径>
set -e
cd "$(dirname "$0")/../.."
printf '{"md":%s}\n' "$(node -e 'console.log(JSON.stringify(process.argv[1]))' "$PWD/$1")" > /tmp/ego-import-args.json
exec ego-browser nodejs < scripts/publish/import-doc.mjs
