# Lab 5 — Screenshots



| File | Step |
| --- | --- |
| `Step1-create.png` | create database/collection |
| `Step2-insert.png` | `insertOne`, `insertMany`, `countDocuments()` = 10 |
| `Step3-find.png` | filter + projection + sort, and `sort().limit(2)` |
| `Step4-operators-in.png` | `$in` |
| `Step4-operators-or-regex.png` | `$or` / `$lt` / `$gte`, then `$regex` |
| `Step5-update.png` | `$set`, `$push`, `$inc` |
| `Step6-delete.png` | turn `deleteOne` and `deleteMany` |
| `Step7-aggregate.png` | aggregation pipeline result |
| `Step8-explain-before.png` | COLLSCAN, 10 documents examined |
| `Step8-explain-after.png` | FETCH → IXSCAN on `name_1`, 1 document examined |
| `FinalCheck.png` | `countDocuments()` = 10 and both indexes |


