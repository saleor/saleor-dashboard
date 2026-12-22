---
"saleor-dashboard": patch
---

App extensions served from the same origin no longer react to each other's App Bridge actions. Before, when one widget asked to resize, every widget and popup from that origin resized too.
