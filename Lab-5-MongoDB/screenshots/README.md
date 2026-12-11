# Lab 5 — Screenshots to capture

Run the lab in `mongosh` (from this folder):

```bash
mongosh --file lab5_commands.js
```

Best approach: run it step by step so each screenshot shows the command **and**
its output. Paste the commands into the shell in blocks, then press
`Print Screen` / `Win + Shift + S` and save as PNG in this folder.

| File to save | What must be visible |
| --- | --- |
| `Step2-insert.png` | `insertOne`, `insertMany`, `countDocuments()` returning **10** |
| `Step3-find.png` | the BSIT filter result and the `.sort().limit(2)` result |
| `Step4-operators.png` | `$in`, `$or`/`$lt`/`$gte` and `$regex` results |
| `Step5-update.png` | `$set`, `$push`, `$inc` acknowledgements |
| `Step6-delete.png` | both `deletedCount: 1` outputs |
| `Step7-aggregate.png` | the aggregation pipeline and its 3 result rows |
| `Step8-explain.png` | COLLSCAN before, `createIndex` name_1, IXSCAN after |
| `FinalCheck.png` | `countDocuments()` = 10 and `getIndexes()` showing `_id_` and `name_1` |

Naming is not graded — clear names help the reader follow the order.
