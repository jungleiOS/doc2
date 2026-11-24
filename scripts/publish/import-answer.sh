#!/bin/bash
# 知乎回答一键导入：把定稿 md（图片须为图床外链）导入问题页编辑器
# 用法：scripts/publish/import-answer.sh <定稿md路径> [问题URL] [space名]
#   space 名默认 zhihu-draft-<问题id>，每个问题独立 space，跨会话互不抢占
# 环境变量 EGO_TAKEOVER=1：控制权在用户侧时强制接管（默认不抢）
set -e
cd "$(dirname "$0")/../.."
printf '{"md":%s,"url":%s,"space":%s}\n' \
  "$(node -e 'console.log(JSON.stringify(process.argv[1]))' "$1")" \
  "$(node -e 'console.log(JSON.stringify(process.argv[1]||""))' "$2")" \
  "$(node -e 'console.log(JSON.stringify(process.argv[1]||""))' "$3")" > /tmp/ego-import-args.json
exec ego-browser nodejs < scripts/publish/import-answer.mjs
