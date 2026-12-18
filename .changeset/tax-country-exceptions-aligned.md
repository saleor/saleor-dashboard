---
"saleor-dashboard": patch
---

Fixed the country exceptions list in Taxes › Channels. Its column headers were stacked above each other and the rows ran past the right edge of the card, so the "Charge taxes" and "Show gross prices" columns didn't line up with their headers. The list is now a table whose headers align with each row, and the tax calculation select fits inside the card. Tax rate inputs on the Countries and Tax classes tabs now show "%" after the value instead of before it.

Taxes page were refactored to drop legacy Material UI code.
