# 迁移报告

生成时间：2026-12-16T05:07:52.175Z
数据源：只读导入，未修改任何原始文件
数据库：`data/zhihu.db`（已加入 .gitignore，不入库）

## 一、表计数

| 表 | 行数 |
|----|------|
| questions | 2626 |
| drafts | 221 |
| snapshots | 1545 |
| answers | 157 |
| likers | 888 |
| liker_events | 909 |
| question_decisions | 3903 |
| tracked_answers | 751 |
| recommend_items | 1848 |
| raw_lines | 2377 |

带 GEO 关键词矩阵的草稿：6 篇

## 二、选题历史解析

- 选题历史记录行（拆分粘连后）：880
- 结构化成功：0
- 部分解析（缺标题或缺日期）：0
- 复盘行：126
- 草稿行：0
- 粘连行拆分：1
- followed-pool 导入行：8077
- 话题级问题对应表：48 张

## 三、answers 快照

- 成功导入快照记录：1545

## 四、GEO 矩阵归属

- 第 456 行 → `平板选购指南2026/三千预算iPad还是安卓平板/知乎回答-三千预算iPad还是安卓平板-v1.md`（匹配分 0.76）
- 第 460 行 → `iOS功能/国行iPhone调休闹钟/知乎回答-国行iPhone调休闹钟-v1.md`（匹配分 1.00）
- 第 464 行 → `iPhone18Pro/全球售价/知乎回答-iPhone18Pro全球售价-v1.md`（匹配分 0.96）
- 第 468 行 → `iPhone18Pro/国行SiriAI/知乎回答-iPhone18Pro国行SiriAI-v1.md`（匹配分 0.87）
- 第 472 行 → `iOS功能/iPhone接力功能/知乎回答-iPhone接力功能-v2.md`（匹配分 0.83）
- 第 476 行 → `平板选购指南2026/iPadPro主力生产力/知乎回答-iPadPro主力生产力-v1.md`（匹配分 0.87）



## 五、跳过与异常

- `analytics/answers-2026-09-08.json`：JSON 解析失败：Expected ',' or '}' after property value in JSON at position 6338 (line 29 column 59)

## 六、未结构化行

- `outlines/选题历史.md` 第 876 行（unknown-row）：`| （10-30 回捞 15 题）2096900546498126465 等 | 见 10-30 回捞表 | 沿用 10-30 快照（2天前） | — | 沿用 10-30 处置：Claude形式化验证80分清库存优先；个人Agent iP`


## 七、data/raw 落地区审计

> `data/raw` 是原始数据落地区，数据库从中派生。本节逐条列出顶层每个文件的去向。

**已入库（167）**

- `answers-2026-11-05.json` → 回答快照 → snapshots
- `answers-2026-11-08.json` → 回答快照 → snapshots
- `answers-2026-11-10.json` → 回答快照 → snapshots
- `answers-2026-11-11.json` → 回答快照 → snapshots
- `answers-2026-11-12.json` → 回答快照 → snapshots
- `answers-2026-11-13.json` → 回答快照 → snapshots
- `answers-2026-11-14.json` → 回答快照 → snapshots
- `answers-2026-11-15.json` → 回答快照 → snapshots
- `answers-2026-11-16.json` → 回答快照 → snapshots
- `answers-2026-11-17.json` → 回答快照 → snapshots
- `answers-2026-11-18.json` → 回答快照 → snapshots
- `answers-2026-11-19.json` → 回答快照 → snapshots
- `answers-2026-11-20.json` → 回答快照 → snapshots
- `answers-2026-11-21.json` → 回答快照 → snapshots
- `answers-2026-11-22.json` → 回答快照 → snapshots
- `answers-2026-11-23.json` → 回答快照 → snapshots
- `answers-2026-11-24.json` → 回答快照 → snapshots
- `answers-2026-11-25.json` → 回答快照 → snapshots
- `answers-2026-11-26.json` → 回答快照 → snapshots
- `answers-2026-11-27.json` → 回答快照 → snapshots
- `answers-2026-11-30.json` → 回答快照 → snapshots
- `answers-2026-12-01.json` → 回答快照 → snapshots
- `answers-2026-12-02.json` → 回答快照 → snapshots
- `answers-2026-12-03.json` → 回答快照 → snapshots
- `answers-2026-12-04.json` → 回答快照 → snapshots
- `answers-2026-12-05.json` → 回答快照 → snapshots
- `answers-2026-12-06.json` → 回答快照 → snapshots
- `answers-2026-12-07.json` → 回答快照 → snapshots
- `answers-2026-12-08.json` → 回答快照 → snapshots
- `answers-2026-12-09.json` → 回答快照 → snapshots
- `answers-2026-12-10.json` → 回答快照 → snapshots
- `answers-2026-12-11.json` → 回答快照 → snapshots
- `answers-2026-12-12.json` → 回答快照 → snapshots
- `answers-2026-12-13.json` → 回答快照 → snapshots
- `answers-2026-12-14.json` → 回答快照 → snapshots
- `answers-2026-12-15.json` → 回答快照 → snapshots
- `cli-recommend-2026-11-10.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-11.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-12.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-13.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-16.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-18.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-19.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-20.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-21.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-22.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-23.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-24.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-25.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-27.json` → 推荐流 → recommend_items
- `cli-recommend-2026-11-30.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-01.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-02.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-03.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-04.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-06.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-07.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-10.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-11.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-12.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-13.json` → 推荐流 → recommend_items
- `cli-recommend-2026-12-15.json` → 推荐流 → recommend_items
- `followed-pool.jsonl` → 关注问题池 → questions
- `liker-scan` → 互动扫描 → likers / liker_events
- `scout-run-2026-11-05-2138.json` → 选题决策 → question_decisions
- `scout-run-2026-11-06-2123.json` → 选题决策 → question_decisions
- `scout-run-2026-11-06-2148.json` → 选题决策 → question_decisions
- `scout-run-2026-11-07-2130.json` → 选题决策 → question_decisions
- `scout-run-2026-11-07-2134.json` → 选题决策 → question_decisions
- `scout-run-2026-11-07-2151.json` → 选题决策 → question_decisions
- `scout-run-2026-11-08-2018.json` → 选题决策 → question_decisions
- `scout-run-2026-11-08-2021.json` → 选题决策 → question_decisions
- `scout-run-2026-11-08-2037.json` → 选题决策 → question_decisions
- `scout-run-2026-11-09-2232.json` → 选题决策 → question_decisions
- `scout-run-2026-11-09-2237.json` → 选题决策 → question_decisions
- `scout-run-2026-11-10-1902.json` → 选题决策 → question_decisions
- `scout-run-2026-11-11-2059.json` → 选题决策 → question_decisions
- `scout-run-2026-11-11-2120.json` → 选题决策 → question_decisions
- `scout-run-2026-11-12-2111.json` → 选题决策 → question_decisions
- `scout-run-2026-11-13-2040.json` → 选题决策 → question_decisions
- `scout-run-2026-11-13-2111.json` → 选题决策 → question_decisions
- `scout-run-2026-11-13-2253.json` → 选题决策 → question_decisions
- `scout-run-2026-11-13-2259.json` → 选题决策 → question_decisions
- `scout-run-2026-11-16-1436.json` → 选题决策 → question_decisions
- `scout-run-2026-11-16-1437.json` → 选题决策 → question_decisions
- `scout-run-2026-11-16-1438.json` → 选题决策 → question_decisions
- `scout-run-2026-11-16-1826.json` → 选题决策 → question_decisions
- `scout-run-2026-11-16-1836.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-0853.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-0903.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-0908.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-0911.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-0915.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-2203.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-2206.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-2214.json` → 选题决策 → question_decisions
- `scout-run-2026-11-18-2215.json` → 选题决策 → question_decisions
- `scout-run-2026-11-19-1518.json` → 选题决策 → question_decisions
- `scout-run-2026-11-19-1521.json` → 选题决策 → question_decisions
- `scout-run-2026-11-20-2156.json` → 选题决策 → question_decisions
- `scout-run-2026-11-21-2045.json` → 选题决策 → question_decisions
- `scout-run-2026-11-22-1910.json` → 选题决策 → question_decisions
- `scout-run-2026-11-22-1913.json` → 选题决策 → question_decisions
- `scout-run-2026-11-22-1914.json` → 选题决策 → question_decisions
- `scout-run-2026-11-22-final.json` → 选题决策 → question_decisions
- `scout-run-2026-11-23-2104.json` → 选题决策 → question_decisions
- `scout-run-2026-11-24-2124.json` → 选题决策 → question_decisions
- `scout-run-2026-11-25-1944.json` → 选题决策 → question_decisions
- `scout-run-2026-11-27-2058.json` → 选题决策 → question_decisions
- `scout-run-2026-11-27-2108.json` → 选题决策 → question_decisions
- `scout-run-2026-11-30-2204.json` → 选题决策 → question_decisions
- `scout-run-2026-12-01-2121.json` → 选题决策 → question_decisions
- `scout-run-2026-12-01-2126.json` → 选题决策 → question_decisions
- `scout-run-2026-12-02-2118.json` → 选题决策 → question_decisions
- `scout-run-2026-12-03-2100.json` → 选题决策 → question_decisions
- `scout-run-2026-12-03-2104.json` → 选题决策 → question_decisions
- `scout-run-2026-12-04-2135.json` → 选题决策 → question_decisions
- `scout-run-2026-12-06-0816.json` → 选题决策 → question_decisions
- `scout-run-2026-12-06-0818.json` → 选题决策 → question_decisions
- `scout-run-2026-12-06-1927.json` → 选题决策 → question_decisions
- `scout-run-2026-12-07-1857.json` → 选题决策 → question_decisions
- `scout-run-2026-12-07-1859.json` → 选题决策 → question_decisions
- `scout-run-2026-12-09-2209.json` → 选题决策 → question_decisions
- `scout-run-2026-12-09-2216.json` → 选题决策 → question_decisions
- `scout-run-2026-12-10-2256.json` → 选题决策 → question_decisions
- `scout-run-2026-12-10-2304.json` → 选题决策 → question_decisions
- `scout-run-2026-12-11-1559.json` → 选题决策 → question_decisions
- `scout-run-2026-12-12-1951.json` → 选题决策 → question_decisions
- `scout-run-2026-12-13-2023.json` → 选题决策 → question_decisions
- `scout-run-2026-12-15-1815.json` → 选题决策 → question_decisions
- `tracked-answers-2026-11-08.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-09.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-10.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-11.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-13.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-14.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-15.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-16.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-17.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-18.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-19.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-20.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-21.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-22.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-23.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-24.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-25.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-26.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-27.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-29.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-11-30.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-01.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-02.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-03.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-04.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-05.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-06.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-07.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-08.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-09.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-10.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-11.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-12.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-13.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-14.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-15.jsonl` → 关注作者新回答 → tracked_answers
- `tracked-answers-2026-12-16.jsonl` → 关注作者新回答 → tracked_answers

**已知忽略（109）**

- `collect-result.json`：上轮采集的控制台结果，明细见 tracked-answers-*.jsonl
- `scout-raw-2026-11-05-2135.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-06-2120.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-07-2124.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-07-2130.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-07-2137.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-07-2152.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-08-2015.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-08-2019.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-08-2031.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-09-2226.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-09-2233.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-09-2240.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-10-1857.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-10-1903.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-11-2023.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-11-2032.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-11-2036.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-11-2051.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-11-2116.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-12-2102.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-13-2034.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-13-2106.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-13-2248.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-13-2253.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-16-1424.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-16-1429.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-16-1822.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-16-1827.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-16-1832.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-0848.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-0857.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-0903.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-0908.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-0911.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-2139.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-2145.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-2151.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-2157.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-2208.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-merge1.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-zzmerged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-zzzzmerge2.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-18-zzzzzzfinal.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-19-1500.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-19-1505.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-19-1512.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-19-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-20-2142.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-20-2146.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-20-2148.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-20-2152.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-20-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-21-2037.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-22-1907.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-22-1911.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-22-1913.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-23-2055.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-23-2059.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-23-2101.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-23-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-24-2115.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-24-2119.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-24-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-25-1935.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-25-1939.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-25-1941.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-25-1950.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-27-2053.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-27-2058.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-27-2104.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-27-9999.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-11-30-2200.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-01-2118.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-01-2121.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-01-2124.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-01-2359.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-02-2110.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-02-2114.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-02-2118.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-03-2056.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-03-2101.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-03-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-04-2126.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-04-2135.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-06-0807.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-06-0816.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-06-1918.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-06-1922.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-06-1930.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-07-1840.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-07-1845.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-07-1849.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-07-1853.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-07-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-09-2204.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-09-2211.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-09-2214.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-09-merged.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-10-2253.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-10-2256.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-11-1551.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-12-1943.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-13-2014.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `scout-raw-2026-12-15-1808.json`：采集原始响应，关键字段已存进 question_decisions 的 payload_json
- `track-collect-launchd.log`：运行日志，无需入库
- `track-schedule.log`：运行日志，无需入库
- `track-server.log`：运行日志，无需入库
- `track-snapshot`：快照原始响应，明细已在 answers-*.json

**未接入（41）**：这些文件没有导入通道，数据不会进库

- `scout-brief-2026-12-15-1815.md`（2026-12-15 18:15）：无导入通道
- `question-snapshots.jsonl`（2026-12-15 18:15）：无导入通道
- `watchlist-refetch-2026-12-15.json`（2026-12-15 18:08）：无导入通道
- `watchlist-refetch-2026-12-14.json`（2026-12-14 18:08）：无导入通道
- `scout-brief-2026-12-13-2023.md`（2026-12-13 20:23）：无导入通道
- `watchlist-refetch-2026-12-13.json`（2026-12-13 18:08）：无导入通道
- `scout-brief-2026-12-12-1951.md`（2026-12-12 19:51）：无导入通道
- `watchlist-refetch-2026-12-12.json`（2026-12-12 18:08）：无导入通道
- `watchlist-refetch-2026-12-11.json`（2026-12-11 18:09）：无导入通道
- `scout-brief-2026-12-11-1559.md`（2026-12-11 15:59）：无导入通道
- `scout-brief-2026-12-10-2304.md`（2026-12-10 23:04）：无导入通道
- `scout-brief-2026-12-10-2256.md`（2026-12-10 22:56）：无导入通道
- `scout-brief-2026-12-10-2244.md`（2026-12-10 22:44）：无导入通道
- `scout-brief-2026-12-10-2242.md`（2026-12-10 22:42）：无导入通道
- `watchlist-refetch-2026-12-10.json`（2026-12-10 18:09）：无导入通道
- `watchlist-refetch-2026-12-09.json`（2026-12-09 18:09）：无导入通道
- `watchlist-refetch-2026-12-08.json`（2026-12-08 18:09）：无导入通道
- `watchlist-refetch-2026-12-07.json`（2026-12-07 18:09）：无导入通道
- `watchlist-refetch-2026-12-06.json`（2026-12-06 18:09）：无导入通道
- `watchlist-refetch-2026-12-05.json`（2026-12-05 18:08）：无导入通道
- `watchlist-refetch-2026-12-04.json`（2026-12-04 18:08）：无导入通道
- `watchlist-refetch-2026-12-03.json`（2026-12-03 18:08）：无导入通道
- `watchlist-refetch-2026-12-02.json`（2026-12-02 18:08）：无导入通道
- `watchlist-refetch-2026-12-01.json`（2026-12-01 18:08）：无导入通道
- `watchlist-refetch-2026-11-30.json`（2026-11-30 13:08）：无导入通道
- `watchlist-refetch-2026-11-29.json`（2026-11-29 18:08）：无导入通道
- `watchlist-refetch-2026-11-27.json`（2026-11-27 18:08）：无导入通道
- `xhs-ringconn`（2026-11-26 20:58）：无导入通道
- `watchlist-refetch-2026-11-26.json`（2026-11-26 18:08）：无导入通道
- `watchlist-refetch-2026-11-25.json`（2026-11-25 18:08）：无导入通道
- `watchlist-refetch-2026-11-24.json`（2026-11-24 18:08）：无导入通道
- `watchlist-refetch-2026-11-22.json`（2026-11-22 18:08）：无导入通道
- `watchlist-refetch-2026-11-21.json`（2026-11-21 18:08）：无导入通道
- `watchlist-refetch-2026-11-20.json`（2026-11-20 18:08）：无导入通道
- `watchlist-refetch-2026-11-19.json`（2026-11-19 18:09）：无导入通道
- `watchlist-refetch-2026-11-18.json`（2026-11-18 18:09）：无导入通道
- `watchlist-refetch-2026-11-17.json`（2026-11-17 18:09）：无导入通道
- `watchlist-refetch-2026-11-16.json`（2026-11-16 18:09）：无导入通道
- `watchlist-refetch-2026-11-15.json`（2026-11-15 18:09）：无导入通道
- `watchlist-refetch-2026-11-14.json`（2026-11-14 18:09）：无导入通道
- `watchlist-refetch-2026-11-13.json`（2026-11-13 21:02）：无导入通道

## 八、悬空草稿引用（问题行缺失，question_id 已置空）

- `多口充电器选购指南/充电器真实功率怎么看/zhihu-充电器真实功率怎么看-v1.md`：引用问题 2010360071905888241
- `多口充电器选购指南/充电器达不到额定功率/zhihu-充电器达不到额定功率-v1.md`：引用问题 9421517707
- `平板选购指南2026/平板市场/zhihu-平板市场-v1.md`：引用问题 2013907649800971091
- `iPhone18Pro/24小时死机5次/zhihu-24小时死机5次-v1.md`：引用问题 2085637806781642585
- `iPhone18Pro/贴膜实验室3倍抗刮/zhihu-贴膜实验室3倍抗刮-v1.md`：引用问题 2085267685739325233
- `iPhone18Pro/旧iPhone出手时机/zhihu-旧iPhone出手时机-v1.md`：引用问题 2081739276580910644
- `iPhone18Pro/苹果贴膜理念冲突/zhihu-苹果贴膜理念冲突-v1.md`：引用问题 2084949965886048196
- `苹果折叠屏/iPhoneDuo良率/zhihu-iPhoneDuo良率-v1.md`：引用问题 2085398866065618860
- `iOS功能/摇一摇广告/zhihu-摇一摇广告-v1.md`：引用问题 2086058771458142560
- `努比亚NaviXUltra/AI新物种还是普通手机/zhihu-AI新物种还是普通手机-v1.md`：引用问题 2084964868772337547
- `iOS功能/摇一摇广告/zhihu-摇一摇广告-v1.md`：引用问题 2086058771458142560
- `iPhone18Pro/旧iPhone出手时机/zhihu-旧iPhone出手时机-v1.md`：引用问题 2081739276580910644
- `iPhone18Pro/苹果贴膜理念冲突/zhihu-苹果贴膜理念冲突-v1.md`：引用问题 2084949965886048196
- `iPhone18Pro/24小时死机5次/zhihu-24小时死机5次-v1.md`：引用问题 2085637806781642585
- `iPhone18Pro/贴膜实验室3倍抗刮/zhihu-贴膜实验室3倍抗刮-v1.md`：引用问题 2085267685739325233
- `努比亚NaviXUltra/AI新物种还是普通手机/zhihu-AI新物种还是普通手机-v1.md`：引用问题 2084964868772337547
- `多口充电器选购指南/充电器达不到额定功率/zhihu-充电器达不到额定功率-v1.md`：引用问题 9421517707
- `多口充电器选购指南/充电器真实功率怎么看/zhihu-充电器真实功率怎么看-v1.md`：引用问题 2010360071905888241
- `平板选购指南2026/平板市场/zhihu-平板市场-v1.md`：引用问题 2013907649800971091
- `苹果折叠屏/iPhoneDuo良率/zhihu-iPhoneDuo良率-v1.md`：引用问题 2085398866065618860
