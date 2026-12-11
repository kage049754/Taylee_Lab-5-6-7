Taylee JR Henry O 
BSIT 3-6# Laboratory 5 — MongoDB: Answers to Questions

## Q1. What is the difference between a collection in MongoDB and a table in a relational database?

A **collection** is a container of BSON *documents*. It has no fixed schema: each
document in the same collection may have different fields, and a field can hold a
single value, an embedded object, or an array (as in our `students` collection,
where `address` is an embedded object and `grades` is an array).

A **table** is a container of *rows* that must all follow one fixed set of
columns defined by the schema. Adding a field means altering the table structure,
and a row that has no value for a column stores `NULL`.

In short: a table is rigid and column-based, while a collection is flexible and
document-based. That is why MongoDB could store `honors` on only one student after
a `$push`, something a relational table could not do without altering the schema
or using another table.

## Q2. Why do we use dot notation (for example `"address.city"`) when updating an embedded field?

Because `address` is not a separate document with its own `_id` — it is a nested
object *inside* the parent student document. Writing `{ $set: { address: { city: "Los Banos" } } }`
would replace the **whole** `address` object and silently delete `province`.

Dot notation tells MongoDB to walk into the embedded object and change only the
named leaf field, leaving the sibling fields untouched. The same notation is used
in queries (`{ "address.city": "Calamba" }`) and in projections.

## Q3. What changed in the `explain()` output after the index was created, and why does it matter for large collections?

Before the index the winning plan was a **COLLSCAN** — MongoDB read every document
in the collection and `totalDocsExamined` equalled the collection size (10).

After `createIndex({ name: 1 })` the plan became **FETCH** over an **IXSCAN** on
`name_1`, and `totalDocsExamined` dropped to 1: MongoDB jumped straight to the
matching entry in the B-tree.

Why it matters: a collection scan grows linearly with the data (O(n)), so on a
million-document collection a lookup by name could read a million documents. An
index scan is logarithmic (O(log n)) and reads only the matching documents, which
means far less disk I/O, less RAM pressure, and much lower response time, at the
cost of extra storage and slightly slower writes.
