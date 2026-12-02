---
"saleor-dashboard": patch
---

Fixed product description editor collapsing when you picked an option from the text toolbar, such as "Convert to" → list. The field shrank to its "Show all" height before the click landed, so the conversion was lost. The field now stays open until you click outside it or tab away.
