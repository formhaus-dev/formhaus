---
"@formhaus/core": patch
---

- Static HTML forms did not post a stored answer whose option was disabled.
- `parseFormData()` counted a posted line break as two characters, so `maxLength` rejected text the browser accepted.
