# Changelog

## 3.23.48

### Patch Changes

- [#7159](https://github.com/saleor/saleor-dashboard/pull/7159) [`6912f53`](https://github.com/saleor/saleor-dashboard/commit/6912f53b58ea45b516246990870afdfd8d3cbaf9) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed product description editor collapsing when you picked an option from the text toolbar, such as "Convert to" → list. The field shrank to its "Show all" height before the click landed, so the conversion was lost. The field now stays open until you click outside it or tab away.

## 3.23.47

### Patch Changes

- [#7150](https://github.com/saleor/saleor-dashboard/pull/7150) [`f2abe7f`](https://github.com/saleor/saleor-dashboard/commit/f2abe7f1b9eec8ec47082832864d3577b68ef766) Thanks [@lkostrowski](https://github.com/lkostrowski)! - On the app details page, Deactivate and Delete moved from their own toolbar row into a "More actions" menu next to the Details and Webhook deliveries tabs. The tab row also shows whether the app is active. Keeping them in a menu makes them harder to click by mistake.

- [#7137](https://github.com/saleor/saleor-dashboard/pull/7137) [`3392f62`](https://github.com/saleor/saleor-dashboard/commit/3392f622ea194ad67c2e102e35bc7e28c732a2d8) Thanks [@mirekm](https://github.com/mirekm)! - The sign-in, password reset, new password and "can't reach Saleor" screens have a new design, matching the Saleor Cloud sign-in. When the sign-in page can't load the available login methods, it now shows an error with a Retry button instead of loading forever.

- [#7132](https://github.com/saleor/saleor-dashboard/pull/7132) [`3cb54f6`](https://github.com/saleor/saleor-dashboard/commit/3cb54f68a5dda4286ae649277acc04fa0a671642) Thanks [@lkostrowski](https://github.com/lkostrowski)! - For users signed in through Saleor Cloud, the whole sidebar header now opens the environment switcher and highlights on hover, instead of a small chevron button next to the environment name. The sidebar collapse button keeps working on its own.

- [#7127](https://github.com/saleor/saleor-dashboard/pull/7127) [`c32c1c3`](https://github.com/saleor/saleor-dashboard/commit/c32c1c361d3489c24f94c6f5f79487cebb256710) Thanks [@lkostrowski](https://github.com/lkostrowski)! - If you signed in with "Continue with Saleor Cloud", Configuration now has a "Snapshots and data" page, also found by searching settings for "snapshot", "restore" or "clear database". It lists the environment's snapshots and lets you create, restore and delete them, restore from any snapshot in your organization, replace the data with a sample store, or clear its orders or its whole database. Destructive actions ask you to type the environment's name and then a phrase saying what will happen, both exactly, and "Restore from…" is shown in orange. Actions your Saleor Cloud role doesn't allow, or that must wait for a running task, are disabled with the reason. Previously this was only possible in the Saleor Cloud console.

- [#7140](https://github.com/saleor/saleor-dashboard/pull/7140) [`0f04907`](https://github.com/saleor/saleor-dashboard/commit/0f049079f58fab25934af70c36c6ba036842ed08) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Finalizing a draft order that contains a variant not available in the order's channel now marks that line in the order lines list with "Not available for sale this channel". Previously the only feedback was a generic "Cannot add lines with unavailable variants." error that didn't say which line to remove.

- [#7128](https://github.com/saleor/saleor-dashboard/pull/7128) [`0fc19b8`](https://github.com/saleor/saleor-dashboard/commit/0fc19b8502e6477a623df5962903a26446245e1b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Staff can now add, change, and remove a voucher on a draft order. Before, the draft order summary showed an applied voucher but gave no way to set one. The summary now has an "Add voucher" link that opens a dialog. Staff with the "Manage discounts" permission search active vouchers in the order's channel, and each voucher shows its discount, such as "10% off" or "Free shipping". The dialog then picks the voucher's first unused code, and staff can choose a different code or type one instead. Other staff type the code. Errors from the API, such as an invalid or inactive code, show in the dialog. When a voucher is applied, the summary shows its code with "Change" and "Remove".

- [#7134](https://github.com/saleor/saleor-dashboard/pull/7134) [`a0fef72`](https://github.com/saleor/saleor-dashboard/commit/a0fef724ef030163e7c11cfb219580eda9d145f8) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The webhook events picker keeps the selected object highlighted, shows each object's event count next to its name instead of wrapping below it, and its objects can be selected with the keyboard. The "Action" column headers on webhook lists now line up with their buttons, and the webhook permission warning uses the same callout style as the rest of the Dashboard, inset like the other sections. The name and value inputs for custom request headers now sit on the same line.

- [#7125](https://github.com/saleor/saleor-dashboard/pull/7125) [`2a72268`](https://github.com/saleor/saleor-dashboard/commit/2a72268ef311b2e8ea318e6b5a8a3e0e65fb4e2b) Thanks [@peelar](https://github.com/peelar)! - Opening "Share feedback" from What's New or the command menu no longer flashes the page behind. The feedback dialog now takes over in place, with the backdrop staying dark.

- [#7138](https://github.com/saleor/saleor-dashboard/pull/7138) [`79494e0`](https://github.com/saleor/saleor-dashboard/commit/79494e0edd583297366ca34d136430841d39e403) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The app install page now shows the whole manifest before you install: identifier, version, author, every domain the app will receive data on, permissions, Dashboard extensions, and webhooks. Apps whose manifest and endpoints are all on the Saleor app domain are marked as official Saleor apps. Any other app is marked as external and shows a warning, and you must confirm that you trust its domains before you can install it. A domain that differs from the manifest's, such as an auth token sent to another host, is flagged. Manifest validation issues and an unsupported Saleor version are also shown.

- [#7136](https://github.com/saleor/saleor-dashboard/pull/7136) [`a294381`](https://github.com/saleor/saleor-dashboard/commit/a2943813b100fbc7763c06ce57e8580dbb44eeab) Thanks [@mirekm](https://github.com/mirekm)! - Logging out in Chrome and other Chromium-based browsers now finishes cleanly. Before, the sign-in page could stay stuck on its loading indicator, and the browser console showed "InvalidStateError: A request is already pending".

- [#7148](https://github.com/saleor/saleor-dashboard/pull/7148) [`4bd5869`](https://github.com/saleor/saleor-dashboard/commit/4bd58699ed269a6b5a20e5254369f64f2ff44630) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The "Manage app" page now shows what is installed in the same layout as the install page: an overview with the version and installation date, every URL the app is reached at grouped by domain (app URL, manifest, webhooks with their events, extensions), and the granted permissions. Webhook deliveries moved to their own tab. Hovering a connection shows a button that copies its URL. Webhooks also get a GraphQL button that copies the subscription query as formatted GraphQL, decoding queries that were saved JSON-escaped.

- [#7134](https://github.com/saleor/saleor-dashboard/pull/7134) [`a0fef72`](https://github.com/saleor/saleor-dashboard/commit/a0fef724ef030163e7c11cfb219580eda9d145f8) Thanks [@lkostrowski](https://github.com/lkostrowski)! - On narrower screens, the permission list on custom extension and permission group pages no longer shows a larger gap in the middle of the list. When the list's two columns stack into one, the space between them now matches the space between the other permissions.

- [#7139](https://github.com/saleor/saleor-dashboard/pull/7139) [`c8e2746`](https://github.com/saleor/saleor-dashboard/commit/c8e274658e3cd14e7687d519a5068fbc220e6a7a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The product availability panel no longer shows a false "No shipping zones" warning and "Reports stock, but no coverage" result on shops with more than 100 shipping zones. Before, it read only the first 100 zones in the shop, so channels whose zones came later looked uncovered. It now loads every zone linked to the product's channels.

- [#7129](https://github.com/saleor/saleor-dashboard/pull/7129) [`a36ea16`](https://github.com/saleor/saleor-dashboard/commit/a36ea16380a053b929ef5fd99bafe92b817cf300) Thanks [@peelar](https://github.com/peelar)! - Hovering the sidebar's collapse and expand buttons no longer turns them solid white. They now get the same subtle highlight as the navigation items next to them.

- [#7153](https://github.com/saleor/saleor-dashboard/pull/7153) [`488ed36`](https://github.com/saleor/saleor-dashboard/commit/488ed3618a234bf533ebb1d3be5f583ddbbc43d7) Thanks [@lkostrowski](https://github.com/lkostrowski)! - On your own staff profile, "Reset password" is now "Change password": enter your current password and a new one, and it changes right away without an email. If you don't remember your current password, the dialog links to the old flow that emails a reset link.

  Staff members with the Manage staff permission can now send a password reset link to another active staff member from the "More actions" menu on that member's details page. The member's current password keeps working until they set a new one with the emailed link. The "Resend invitation" button is now shown only to users with the Manage staff permission.

## 3.23.46

### Patch Changes

- [#7119](https://github.com/saleor/saleor-dashboard/pull/7119) [`657bfae`](https://github.com/saleor/saleor-dashboard/commit/657bfaeb8bf94e23ef74486a00417800eedf0a3d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - If you signed in with "Continue with Saleor Cloud", the sidebar now shows the current environment's name in place of "Saleor Dashboard", with a Production or Sandbox badge and its project and organization below. The switch button next to it opens a dialog that lists all your environments grouped by project, with search, production environments marked, and the current one selected. Previously the sidebar only showed a small menu button, and you had to step through organizations and projects to find an environment.

- [#7114](https://github.com/saleor/saleor-dashboard/pull/7114) [`88aa035`](https://github.com/saleor/saleor-dashboard/commit/88aa0353e179e120ae62769257b3aa653295ee06) Thanks [@peelar](https://github.com/peelar)! - The feedback survey now opens in a Dashboard dialog, from the sidebar "Send feedback" button or "Share feedback" in the command menu, instead of PostHog's floating popup. "Share feedback" in the command menu now also works on phone-sized screens.

- [#7118](https://github.com/saleor/saleor-dashboard/pull/7118) [`ce79874`](https://github.com/saleor/saleor-dashboard/commit/ce798740ce10f153214ab00a8153de289afa3a87) Thanks [@peelar](https://github.com/peelar)! - Feature hints (the pulsing dots next to new features) now show only to staff who joined before the feature shipped. A new staff member, or a new Dashboard, no longer shows hints for features that were never new to you. The What's New list still lists every change.

- [#7113](https://github.com/saleor/saleor-dashboard/pull/7113) [`e836736`](https://github.com/saleor/saleor-dashboard/commit/e836736e6815785fba0d7c004fd490c622b0d147) Thanks [@peelar](https://github.com/peelar)! - The What's New window now has a "Share feedback" link that asks "What should we build next?" in a Dashboard dialog, replacing "Suggest a change", which opened a new GitHub issue. When the feature request survey isn't available, "Suggest a change" is shown as before.

## 3.23.45

### Patch Changes

- [#7112](https://github.com/saleor/saleor-dashboard/pull/7112) [`74dbb3d`](https://github.com/saleor/saleor-dashboard/commit/74dbb3d42d06cfbb90e2a4f50ef462e63f84f5cd) Thanks [@peelar](https://github.com/peelar)! - You can now share feedback from the command menu (⌘K or Ctrl+K). Choose "Share feedback", or search for words like "bug" or "idea", to open the feedback survey. The action appears only when the feedback survey is available.

- [#7106](https://github.com/saleor/saleor-dashboard/pull/7106) [`8855338`](https://github.com/saleor/saleor-dashboard/commit/8855338907c7a3989fdfdfe2dd2ab26090388608) Thanks [@mirekm](https://github.com/mirekm)! - The description of the Company Information section in Settings → Store no longer mentions an email address. The card has no email field; the sentence was left over from a mailing section removed in 2021. It also no longer says the address is used to calculate shipping rates, which Saleor doesn't do. It now says what the card holds and where it shows up: storefronts and apps can show it, and the Customer Emails app uses the address in email footers unless the app's own branding sets a different one.

- [#7100](https://github.com/saleor/saleor-dashboard/pull/7100) [`173eb8d`](https://github.com/saleor/saleor-dashboard/commit/173eb8d182cfa78348140447d76750e7326a63d0) Thanks [@mirekm](https://github.com/mirekm)! - When the metadata dialog of an order, an order line or a fulfillment can't load the metadata, it now says "Couldn't load metadata" with a Retry button, and Save stays disabled. Before, the order and fulfillment dialogs kept showing loading placeholders with no explanation. The order line dialog showed empty editors instead, and saving them reported "Metadata updated" although nothing was saved.

- [#7100](https://github.com/saleor/saleor-dashboard/pull/7100) [`173eb8d`](https://github.com/saleor/saleor-dashboard/commit/173eb8d182cfa78348140447d76750e7326a63d0) Thanks [@mirekm](https://github.com/mirekm)! - Metadata editors no longer throw away what you typed. When a save fails, your changes stay in the editor so you can try again; before, the editor went back to the saved values. When the metadata reloads while you're editing, for example because an app changed it, your changes stay as they are. Save stays disabled while a field shows an error, such as a duplicate key, instead of saving over the existing entry. While a save is running, the editor can't be closed and Save shows that it's busy; it closes as soon as the save is done. A row added and left without a key no longer counts as a change.

- [#7099](https://github.com/saleor/saleor-dashboard/pull/7099) [`6a791bf`](https://github.com/saleor/saleor-dashboard/commit/6a791bf6fb979a677005de04943923673efcadc4) Thanks [@mirekm](https://github.com/mirekm)! - Saving metadata now sends only the entries you added or changed, plus the keys you removed. Before, every save also re-sent each entry you hadn't touched with the value it had when the editor loaded, so it could undo a change that an app or another user made in the meantime. This applies to every metadata editor in the dashboard.

- [#7100](https://github.com/saleor/saleor-dashboard/pull/7100) [`173eb8d`](https://github.com/saleor/saleor-dashboard/commit/173eb8d182cfa78348140447d76750e7326a63d0) Thanks [@mirekm](https://github.com/mirekm)! - When saving metadata worked but reloading it afterwards failed, the metadata dialog now still confirms the save with "Metadata updated" and closes. Before, it stayed open without any message, as if the save had failed.

- [#7099](https://github.com/saleor/saleor-dashboard/pull/7099) [`6a791bf`](https://github.com/saleor/saleor-dashboard/commit/6a791bf6fb979a677005de04943923673efcadc4) Thanks [@mirekm](https://github.com/mirekm)! - When saving metadata fails because the request doesn't go through (for example, the connection drops), the metadata editor now stays open instead of saying "Metadata updated" and closing. Before, it reported a save that never happened.

- [#7100](https://github.com/saleor/saleor-dashboard/pull/7100) [`173eb8d`](https://github.com/saleor/saleor-dashboard/commit/173eb8d182cfa78348140447d76750e7326a63d0) Thanks [@mirekm](https://github.com/mirekm)! - The metadata dialogs of orders, order lines and fulfillments now load the current metadata every time they open, instead of showing what they loaded the last time. A load that fails never shows earlier values as if they were current, Retry shows that it's loading again, and the order line dialog no longer shows an empty order line above the error.

- [#7085](https://github.com/saleor/saleor-dashboard/pull/7085) [`54b96af`](https://github.com/saleor/saleor-dashboard/commit/54b96af94a84e4a2d71f57706e7c4f1966926702) Thanks [@antonioalmeida](https://github.com/antonioalmeida)! - The Portuguese interface is now fully translated into European Portuguese. Many screens, including warehouses, channels, orders, and the rich-text editor, previously showed English text when Portuguese was selected; every message now has a Portuguese translation. Existing Portuguese wording now uses European terms, for example "palavra-passe" instead of "senha" and "morada" instead of "endereço". Counts of zero use the plural ("0 produtos" instead of "0 produto"), and numbers, prices, and dates follow European Portuguese formatting (for example "12 345,60 €"). Brazilian Portuguese keeps its own translation.

- [#7098](https://github.com/saleor/saleor-dashboard/pull/7098) [`513686a`](https://github.com/saleor/saleor-dashboard/commit/513686a75a0de29c4a6e01f8f518ef1251b5177b) Thanks [@mirekm](https://github.com/mirekm)! - Changing the type of a new promotion no longer removes the rules you added without asking. Before, switching from Catalog to Order deleted every rule, and switching back didn't bring them back. Now the dashboard asks first: Cancel keeps the type and the rules, and Change type removes them, because Catalog and Order rules can't move to the other type. With no rules added, the type changes right away.

- [#7104](https://github.com/saleor/saleor-dashboard/pull/7104) [`a84ffaa`](https://github.com/saleor/saleor-dashboard/commit/a84ffaaaed6f69b9417e13ffafa16d7a27bade5f) Thanks [@mirekm](https://github.com/mirekm)! - Promotion pages now have an "Edit promotion metadata" button in the top bar, so staff who can manage discounts can view and edit a promotion's public and private metadata in the dashboard, the same way as on vouchers. Before, promotion metadata could only be changed through the API.

- [#7097](https://github.com/saleor/saleor-dashboard/pull/7097) [`1bb5eed`](https://github.com/saleor/saleor-dashboard/commit/1bb5eed6469c534724f208d758ebfa99967f9163) Thanks [@mirekm](https://github.com/mirekm)! - The search box on the promotions list now says "Search by exact promotion name". The search only finds a promotion whose whole name you type, because Saleor can't match part of a name. Before, the box said "Search promotions...", so typing part of a name showed "No promotions found" with no hint why.

- [#7108](https://github.com/saleor/saleor-dashboard/pull/7108) [`05d977c`](https://github.com/saleor/saleor-dashboard/commit/05d977cdb6f32b1be1b930f27892883420f89be2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Making linked text bold, italic or strikethrough in a rich text editor no longer removes the link. Before, applying any of these to a selected link silently unlinked it.

- [#7110](https://github.com/saleor/saleor-dashboard/pull/7110) [`a21b975`](https://github.com/saleor/saleor-dashboard/commit/a21b975f3e81e7cd490cc47c7328d9de72d8bf79) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The rich text editor's embed and image texts are now translated: the "Embed" menu item, the "Add embed by link" and "Add image by link" buttons, the link prompts, and the error for a link that can't be embedded. Before, they were always shown in English.

- [#7109](https://github.com/saleor/saleor-dashboard/pull/7109) [`03d8a3e`](https://github.com/saleor/saleor-dashboard/commit/03d8a3e89a6b58529bce62ae636d3e43a3070843) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The rich text editor now has an "Embed" item in its "+" menu. It asks for a link and embeds a YouTube or Vimeo video, a post, or another supported page. Before, an embed could only be added by pasting a link into an empty line, which was hard to find. If the link can't be embedded, the editor now shows an error. An embed block with no link isn't saved.

- [#7108](https://github.com/saleor/saleor-dashboard/pull/7108) [`05d977c`](https://github.com/saleor/saleor-dashboard/commit/05d977cdb6f32b1be1b930f27892883420f89be2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Rich text editors (product, category, collection and page descriptions) have a new "Open in new tab" button in the formatting toolbar. Select a link and click it to make the link open in a new tab; click it again to turn that off. The button is greyed out when the selection is not a link. Saleor saves the setting from the version that allows `target="_blank"` on rich text links.

- [#7108](https://github.com/saleor/saleor-dashboard/pull/7108) [`05d977c`](https://github.com/saleor/saleor-dashboard/commit/05d977cdb6f32b1be1b930f27892883420f89be2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The rich text editor's block menu ("+") and formatting toolbar are no longer cut off at the edge of their section on product, category, collection and discount details pages. Before, the menu was clipped by the section card, so options near the bottom (such as lists, quote and table) were hidden.

- [#7101](https://github.com/saleor/saleor-dashboard/pull/7101) [`6856287`](https://github.com/saleor/saleor-dashboard/commit/6856287b1e0595bb74ad56470b6d3a83c1bb9622) Thanks [@mirekm](https://github.com/mirekm)! - Settings → Store now has an "Edit store metadata" button in the top bar, so staff who can manage settings can view and edit the store's public and private metadata in the dashboard, the same way as on channels or warehouses. Before, store metadata could only be changed through the API.

- [#7111](https://github.com/saleor/saleor-dashboard/pull/7111) [`34c4f70`](https://github.com/saleor/saleor-dashboard/commit/34c4f700cda3c1ce97bbf7461fcd34e778d26972) Thanks [@mirekm](https://github.com/mirekm)! - After saving a structure where moving or deleting some items failed, the item tree now reloads and shows what was actually saved. Before, it went back to how the structure looked before the save, so the moves and deletions that did go through looked undone until the page was reloaded. The error messages for failed changes are unchanged.

- [#7105](https://github.com/saleor/saleor-dashboard/pull/7105) [`ba3567f`](https://github.com/saleor/saleor-dashboard/commit/ba3567f8237b3f4c1e7dfbb7bbd3f0c5f9370e02) Thanks [@mirekm](https://github.com/mirekm)! - Structure pages (Modeling → Structures) now have an "Edit structure metadata" button in the top bar, so staff who can manage structures can view and edit a structure's public and private metadata in the dashboard, the same way as on warehouses or models. Before, structure metadata could only be changed through the API.

- [#7103](https://github.com/saleor/saleor-dashboard/pull/7103) [`572f591`](https://github.com/saleor/saleor-dashboard/commit/572f59101185f7d84779d4228309b56d1e550193) Thanks [@mirekm](https://github.com/mirekm)! - Taxes → Channels now has an "Edit tax configuration metadata" button in the top bar, so staff who can handle or manage taxes can view and edit the public and private metadata of the selected channel's tax configuration in the dashboard. Before, tax configuration metadata could only be changed through the API.

- [#7084](https://github.com/saleor/saleor-dashboard/pull/7084) [`0ec9ab5`](https://github.com/saleor/saleor-dashboard/commit/0ec9ab50bd5e5a331941f891be53d4732e4c3f3b) Thanks [@antonioalmeida](https://github.com/antonioalmeida)! - More of the Dashboard can now be translated. Text that previously stayed in English in every language, including the rich-text editor toolbar and tools, filter values, GraphiQL controls, order and gift card history, payment and transaction labels, error pages, notifications, and the sidebar store avatar label, now uses the translation catalogue.

- [#7096](https://github.com/saleor/saleor-dashboard/pull/7096) [`e0638d3`](https://github.com/saleor/saleor-dashboard/commit/e0638d33c25a0040a19b19ccf5a133f31eea6508) Thanks [@mirekm](https://github.com/mirekm)! - The voucher usage limit labelled "One use per customer" is now labelled "One use per email address", and its description says that the same person can redeem again with a different address. The limit has always been checked against the email address on the checkout or order, not against a person or an account, so the old wording promised more than the setting does. The description now also points to a total limit or one-use codes for capping redemptions, and the setting has moved below "One use per code" so that the two limits that do cap redemptions come first. How vouchers are applied has not changed.

## 3.23.44

### Patch Changes

- [#7079](https://github.com/saleor/saleor-dashboard/pull/7079) [`b7f6513`](https://github.com/saleor/saleor-dashboard/commit/b7f6513704da6a707c28f135d390a2ded4766bc4) Thanks [@mirekm](https://github.com/mirekm)! - A token refresh that fails for a moment no longer logs you out. Previously, when the request that renews the session failed (a dropped connection, a timeout, a 502 or 503), the dashboard treated it as an expired session: it logged out, deleted the saved session and showed "Your session has expired". Now the failed request reports the connection error and the session is kept, so the next request tries the refresh again. A refresh token the API refuses still logs out.

- [#7080](https://github.com/saleor/saleor-dashboard/pull/7080) [`b68bc2f`](https://github.com/saleor/saleor-dashboard/commit/b68bc2f6399019fa741c6ee6e2c389cece46c8e8) Thanks [@mirekm](https://github.com/mirekm)! - Logging out, or signing in to another account, while the dashboard is renewing the session no longer lets the old session come back. Previously, a renewal that finished after logout put the old session's access token back, and requests from the old session were sent again after logout. A renewal refused after another login could also log the new account out. Now a renewal result from a session that has ended is ignored, and requests that were waiting on it are dropped without an error message. Choosing "Sign in with another account" on the "Can't reach Saleor" screen also ends the saved session, so a renewal still running can't open the dashboard as the previous account. If the API refuses to renew the session while a request waits for it, "Your session has expired" now shows, instead of the requests failing with unrelated errors.

- [#7079](https://github.com/saleor/saleor-dashboard/pull/7079) [`b7f6513`](https://github.com/saleor/saleor-dashboard/commit/b7f6513704da6a707c28f135d390a2ded4766bc4) Thanks [@mirekm](https://github.com/mirekm)! - The dashboard no longer hangs on the loading screen when it can't reach Saleor at startup. Previously, when renewing the saved session failed (offline, a timeout, a 502 or 503), the loader showed until the page was reloaded, with an unhandled error in the console. Now the dashboard retries twice, then shows "Can't reach Saleor" with the API address, a Try again button and a way to sign in with another account. The saved session is kept, and the dashboard tries again when the browser comes back online and every 30 seconds, so it continues once Saleor answers.

- [#7082](https://github.com/saleor/saleor-dashboard/pull/7082) [`a8b5e94`](https://github.com/saleor/saleor-dashboard/commit/a8b5e940c37143de696f959c080bfbb3c9f7d2fa) Thanks [@mirekm](https://github.com/mirekm)! - When the dashboard can't reach Saleor, a banner above the page now says so: "You're offline" when the browser has no network connection, or "Can't reach Saleor" when requests get no answer, including when a proxy answers with a 502, 503 or 504 page. It says you're still signed in and unsaved changes stay on the page, stays in view while you scroll, keeps checking on its own, and offers Try now. Once Saleor answers, it shows "Connected again" for a few seconds, and the parts of the page that failed to load during the outage load by themselves. A single dropped request no longer looks like an outage: the banner only appears if a check a second later fails too. If part of a page keeps failing while Saleor answers other requests, "Couldn't load some data" says so once instead. The "Can't reach Saleor" screen at startup now also tries again as soon as Saleor answers.

- [#7082](https://github.com/saleor/saleor-dashboard/pull/7082) [`a8b5e94`](https://github.com/saleor/saleor-dashboard/commit/a8b5e940c37143de696f959c080bfbb3c9f7d2fa) Thanks [@mirekm](https://github.com/mirekm)! - Requests that fail because Saleor can't be reached no longer show raw error text such as "Failed to fetch" or "Unexpected token '<' … is not valid JSON". While the connection banner is shown, a page that couldn't load gets no separate error toast. On screens without the banner, such as sign-in, it shows "Couldn't load some data. Reload the page to try again." An action that got no answer shows "No answer from Saleor. Check whether the change went through before trying again.", because the change may have reached Saleor even though no answer came back.

- [#7092](https://github.com/saleor/saleor-dashboard/pull/7092) [`69b8d02`](https://github.com/saleor/saleor-dashboard/commit/69b8d02f8f89a5e9b3c348e32f28a1ef47453e0f) Thanks [@mirekm](https://github.com/mirekm)! - Deleting a promotion or voucher with unsaved changes now opens its list. Previously it was deleted, but the page stayed on it behind a "Leave without saving changes?" prompt. After deleting a promotion, Back now returns to the page you came from instead of the deleted promotion.

- [#7087](https://github.com/saleor/saleor-dashboard/pull/7087) [`787a059`](https://github.com/saleor/saleor-dashboard/commit/787a059b6489fd64d463a3d702881e774b4d6be5) Thanks [@mirekm](https://github.com/mirekm)! - The Active filter on the promotions list now includes promotions that have started and have no end date. They were shown as Active in the Status column, but the filter left them out, so a running promotion could be missed when looking for what's live. The Ended filter no longer includes a promotion that hasn't started yet, which the list shows as Scheduled.

- [#7088](https://github.com/saleor/saleor-dashboard/pull/7088) [`84cd469`](https://github.com/saleor/saleor-dashboard/commit/84cd4699b3a19839cc8a1588b8b991560222eae8) Thanks [@mirekm](https://github.com/mirekm)! - Start and end date filters on the promotions list now use your browser's time zone. Previously the typed time was read as UTC, so a filter could include or leave out promotions a few hours either side of the time you set. A "between" filter with only one date filled in no longer breaks the list with a "Response not successful: Received status code 400" error; it filters by the date that is set.

- [#7076](https://github.com/saleor/saleor-dashboard/pull/7076) [`9a74bcc`](https://github.com/saleor/saleor-dashboard/commit/9a74bcc81336eb5718f0ea5378b3856527a4be08) Thanks [@mirekm](https://github.com/mirekm)! - A failed promotion save no longer removes the end date. Turning off "Set end date" and moving the start past the old end saves in two steps. Previously, when the second step failed, for example because the name was over 255 characters or the connection dropped, the end date was already gone. A promotion that had ended went live again with no end, and the page reloaded that state and discarded the new start date and name. Now the end date is put back, and the page keeps the changes with the error shown, so the merchant can fix it and save again. If the end date cannot be put back, an error says the promotion now has no end date.

- [#7078](https://github.com/saleor/saleor-dashboard/pull/7078) [`25f4972`](https://github.com/saleor/saleor-dashboard/commit/25f497240b5eddf6a6da5739a39c19faf8dcc2a9) Thanks [@mirekm](https://github.com/mirekm)! - Typing a promotion rule reward below 1 no longer drops digits. Previously, the reward field cleared a typed leading zero, so typing `0.05` left `5` in the field. Saving it created a 5% or $5 reward instead of 0.05. Now the field keeps what was typed, and a new rule's reward field starts empty. A reward of 0 now asks for more than 0 instead of saying the reward is required.

- [#7089](https://github.com/saleor/saleor-dashboard/pull/7089) [`dda3c0f`](https://github.com/saleor/saleor-dashboard/commit/dda3c0ff97290c9c8c08e0b5b13bac9a3f86c2d6) Thanks [@mirekm](https://github.com/mirekm)! - A promotion rule's reward is now checked against what Saleor can store before the rule is saved. A percentage with more than 3 decimal places, or a fixed amount with more decimals than the channel's currency allows (such as 10.999 USD), shows an error under the reward value. Previously 0.0001% was saved as 0% without a warning, and a fixed amount like 10.999 USD was rejected only after the rule dialog had closed.

- [#7077](https://github.com/saleor/saleor-dashboard/pull/7077) [`864e38a`](https://github.com/saleor/saleor-dashboard/commit/864e38abd9f8dc9aaed166d2e02f984dc0986dd7) Thanks [@mirekm](https://github.com/mirekm)! - Editing a promotion rule no longer removes its other channels. The rule dialog edits one channel, but a percentage rule created through the API or an app can apply in several. Previously, saving any change to such a rule, even a new name, removed every channel except the first and showed "Rule updated", so the discount stopped in those channels. Now the dialog names the other channels and keeps them on every save. Its channel can't be changed in the dialog, and a fixed amount is blocked before saving when the other channels use another currency.

- [#7089](https://github.com/saleor/saleor-dashboard/pull/7089) [`dda3c0f`](https://github.com/saleor/saleor-dashboard/commit/dda3c0ff97290c9c8c08e0b5b13bac9a3f86c2d6) Thanks [@mirekm](https://github.com/mirekm)! - When saving a rule on an existing promotion fails, the rule dialog now stays open with what you typed and the error under the field. Previously it closed anyway, so the draft was lost and the error was shown after the form had gone.

- [#7075](https://github.com/saleor/saleor-dashboard/pull/7075) [`d2d574e`](https://github.com/saleor/saleor-dashboard/commit/d2d574ec5d1b9602bbb328423c3b44fd861eccf7) Thanks [@mirekm](https://github.com/mirekm)! - Promotion schedules no longer save dates the merchant did not enter. Previously, a partly typed hour was saved as midnight, so a promotion could start or end hours early. A cleared end date with "Set end date" still on removed the end date, so the promotion ran with no end. An end at or before the start was sent to the API, or saved when both were the same instant, so the promotion never ran. A year still being typed, such as 0202, was saved as that year. All showed "Promotion updated". Now these show an inline error under the date or hour and nothing is saved. Voucher schedules now block a year still being typed too. The Schedule status no longer changes to Active or Ended while a date or hour is only partly typed.

- [#7087](https://github.com/saleor/saleor-dashboard/pull/7087) [`787a059`](https://github.com/saleor/saleor-dashboard/commit/787a059b6489fd64d463a3d702881e774b4d6be5) Thanks [@mirekm](https://github.com/mirekm)! - Searching the promotions list while a filter is set no longer fails. Previously the list showed an error ("Cannot mix operators with other filter inputs.") instead of results whenever a search and any filter were combined.

- [#7082](https://github.com/saleor/saleor-dashboard/pull/7082) [`a8b5e94`](https://github.com/saleor/saleor-dashboard/commit/a8b5e940c37143de696f959c080bfbb3c9f7d2fa) Thanks [@mirekm](https://github.com/mirekm)! - Opening a page you hadn't visited yet while offline, or while Saleor can't be reached, no longer shows the "unexpected error" page. "Couldn't open this page" now appears below the connection banner, and the page opens by itself once the connection is back. Choosing another page from the menu shows that page instead of keeping the message. If the connection works but the page still can't be opened, for example right after a new dashboard version is deployed, a Reload page button opens it.

- [#7090](https://github.com/saleor/saleor-dashboard/pull/7090) [`9907064`](https://github.com/saleor/saleor-dashboard/commit/9907064440c22e9d706e25e60991c9c3c10d1b72) Thanks [@mirekm](https://github.com/mirekm)! - Error messages no longer show raw technical text when Saleor fails with a server error, when a proxy or firewall turns a request away, or when something other than Saleor answers, such as a Wi-Fi sign-in page. Loading data now says "Couldn't load some data" with "Saleor ran into a problem (error 500)", "The server refused the request (error 413)" or "The server sent an answer the dashboard can't read", and asks you to reload the page. A failed action says "Saleor ran into a problem (error 500)" or "Unexpected answer from the server" and asks you to check whether the change went through, or says "The server refused the request (error 413). The change wasn't saved." Previously these showed text such as "Unexpected token '<', "<!DOCTYPE"… is not valid JSON" or "Response not successful: Received status code 500". Errors Saleor explains itself are shown as before.

- [#7091](https://github.com/saleor/saleor-dashboard/pull/7091) [`aa3a4d9`](https://github.com/saleor/saleor-dashboard/commit/aa3a4d92e82706ebb70c79d96b41e5b58fff9081) Thanks [@mirekm](https://github.com/mirekm)! - Lists no longer crash when the URL names a sort they don't have. Opening a hand-edited or outdated link such as `/discounts/sales?sort=status` or `/collections?sort=bogus` showed the unexpected-error page; the list now opens in its default order.

- [#7086](https://github.com/saleor/saleor-dashboard/pull/7086) [`3c2ebf9`](https://github.com/saleor/saleor-dashboard/commit/3c2ebf9abbfe569b5723c300689e08e2ad47bcb7) Thanks [@mirekm](https://github.com/mirekm)! - The dashboard no longer opens as a blank page when the language saved in the browser isn't one it supports, such as `undefined`. It now falls back to the default language, and you can choose another in your account settings.

- [#7093](https://github.com/saleor/saleor-dashboard/pull/7093) [`4381f8d`](https://github.com/saleor/saleor-dashboard/commit/4381f8d4c1ff1caec77c493d675435f2af5ae0b8) Thanks [@mirekm](https://github.com/mirekm)! - The variant details and variant create pages now work on narrow screens. Previously, below 1280px the variant list was stacked above the form at full screen height, so the form started a screen further down, and between 1025px and 1279px the list stayed pinned and covered the form while it scrolled. Now the list folds into a switcher above the form: it shows the open variant and its place among the product's variants, has previous and next buttons, and opens the full list with search and "Add variant" on demand. On wide screens the list stays beside the form.

  The variant list also behaves better while it loads and when it is searched: the "Not visible in the list" row no longer flashes above the list while the page loads, a search with no results says so and offers to clear it, and variants can be reordered by touch and with the keyboard.

  Dragging a variant to a new place in the list now keeps it there. Previously the variant jumped back to where it came from and moved again once the change was saved, and the form next to the list was locked meanwhile. Several variants can be moved one after another without waiting, and a move that can't be saved puts the variant back. Pages of variants loaded further down the list now stay loaded after a reorder and after a search is cleared.

- [#7090](https://github.com/saleor/saleor-dashboard/pull/7090) [`9907064`](https://github.com/saleor/saleor-dashboard/commit/9907064440c22e9d706e25e60991c9c3c10d1b72) Thanks [@mirekm](https://github.com/mirekm)! - When saving a voucher gets no answer from Saleor, a server error, or an answer the dashboard can't read, the error message now says "Saleor didn't confirm the save. Check whether it went through before trying again." instead of "Try again.", because the voucher may have been saved anyway and trying again could create it twice.

## 3.23.43

### Patch Changes

- [#7052](https://github.com/saleor/saleor-dashboard/pull/7052) [`f8259b8`](https://github.com/saleor/saleor-dashboard/commit/f8259b8418a3833b8fbe75c0e4f3dbda5dd80027) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated `@saleor/macaw-ui-next` to `3.1.0`. The dashboard looks and behaves the same as with `3.0.0`.

- [#7039](https://github.com/saleor/saleor-dashboard/pull/7039) [`746a120`](https://github.com/saleor/saleor-dashboard/commit/746a120048f57bf7d1fb1d54c7152a2a10af269b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - If you signed in with "Continue with Saleor Cloud", the expanded sidebar now has an environment switcher next to the Saleor logo. It opens on the environments of your current project. Use the back arrow to pick another project, and again to pick another organization; levels with only one option are skipped. Click an environment to open its Dashboard, or Cmd/Ctrl-click to open it in a new tab. The switcher also links to your environment in Saleor Cloud. Users who sign in any other way see no change.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - Product, customer, collection, category, model, draft order, attribute, shipping zone and gift card lists now clear the row selection when the rows change. Previously, after selecting rows and then sorting, filtering, searching or refreshing, the selection stayed on the same row positions while different items moved into them. "Delete" then removed items you never picked. Now the selection clears whenever the items shown change. The voucher list already worked this way.

- [#7057](https://github.com/saleor/saleor-dashboard/pull/7057) [`e0fc99e`](https://github.com/saleor/saleor-dashboard/commit/e0fc99ec621a512fcd7ee2bf7ea4bd29e4034909) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed a crash on the voucher create page. Assigning categories, collections, or products to a new voucher showed the "unexpected error" screen. These items can now be assigned before the voucher is saved.

- [#7055](https://github.com/saleor/saleor-dashboard/pull/7055) [`623947d`](https://github.com/saleor/saleor-dashboard/commit/623947d62a6a8286c98b0c37b9a2afe15bc35e93) Thanks [@mirekm](https://github.com/mirekm)! - Filtering inside a voucher's assign dialog no longer crashes the voucher editor. Previously, applying an attribute filter in Assign products, or an "Is published" filter in Assign collections, replaced the page with an error screen. Now the dialog shows the matching items, and filters set in one assign dialog no longer carry over into the next one you open.

- [#7056](https://github.com/saleor/saleor-dashboard/pull/7056) [`4d20a28`](https://github.com/saleor/saleor-dashboard/commit/4d20a289b97dfbf066cade906eba11fca74ac888) Thanks [@mirekm](https://github.com/mirekm)! - The Eligible products lists on Create voucher can now be paged. Previously Next and Previous were always disabled, so with more assigned items than fit on one page only the first page could be seen. Moving to another page now clears the row selection, so Unassign only removes rows you can see. Removing the only item on the last page, of Eligible products or of the voucher codes, now goes back to the previous page instead of leaving an empty list with no pager.

- [#7061](https://github.com/saleor/saleor-dashboard/pull/7061) [`135b681`](https://github.com/saleor/saleor-dashboard/commit/135b6816226095f67ed23fb4735aba82e0241c04) Thanks [@mirekm](https://github.com/mirekm)! - Creating a voucher no longer leaves a half-made voucher behind. Previously, when the API rejected the channel discount values after the voucher itself was created, the voucher stayed live with its codes and no discount, and trying again failed because the codes were already taken. Now that voucher is deleted again, Create voucher shows "Couldn't create voucher" with the rejected values highlighted, and saving again after fixing them creates the voucher. If the voucher can't be deleted, the dashboard opens it and says its discount values weren't saved. When a save is rejected, on Create voucher or on a saved voucher, the page now scrolls to the section with the problem, and a failure that no field shows stays on screen until dismissed.

- [#7063](https://github.com/saleor/saleor-dashboard/pull/7063) [`c3b4398`](https://github.com/saleor/saleor-dashboard/commit/c3b4398b50922b146c491f5d305745bd3f7bcc6d) Thanks [@mirekm](https://github.com/mirekm)! - Voucher lists keep their pager when the last page is emptied. Previously, unassigning the only category, collection, product or variant on the last page, or deleting the last codes on the last page of codes, removed the pager along with the rows, and the other pages couldn't be reached from there. Now the pager stays, so you can go back to them. After saving removed codes, the code list starts again from its first page.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - The voucher list filters offer Status and Discount type once. Previously you could add a second row for the same field, and the list silently used only the last row instead of combining them. Now, once a field has a row, it isn't offered again; pick several values in that one row instead.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - After a voucher saves, its page shows what was saved and no longer reports unsaved changes. Previously, values the server didn't keep stayed on screen as unsaved changes, with Save still on and a "Leave without saving changes?" prompt. This happened with a minimal order value of 0, a cleared start date, or settings left in a requirement or end date that was switched off. Now the form reloads from the saved voucher.

- [#7065](https://github.com/saleor/saleor-dashboard/pull/7065) [`d6ea65d`](https://github.com/saleor/saleor-dashboard/commit/d6ea65d65a6321c3812095841bd36593190bd1e4) Thanks [@mirekm](https://github.com/mirekm)! - Changing the voucher list's filters now clears the row selection. Previously the selection stayed on the same row position while the rows changed, so a different voucher became selected and "Delete vouchers" would delete a voucher you never picked. Now the selection clears whenever the vouchers in the list change, after a filter, search, sort or page change or a refresh that reorders them, and opening the delete dialog keeps it.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - Sorting the voucher list by Name now orders vouchers by their name. Previously the Name column asked the API to sort by the first code, an option the API no longer supports, so the rows didn't follow the names shown. The default voucher list order follows the Name column too.

- [#7059](https://github.com/saleor/saleor-dashboard/pull/7059) [`0412306`](https://github.com/saleor/saleor-dashboard/commit/0412306876a72cdf66c469e5f08c9d3f162a296c) Thanks [@mirekm](https://github.com/mirekm)! - Vouchers no longer save a partly entered schedule date or time. Previously, clearing one part of the end date removed the voucher's end date, a partly entered start date started the voucher immediately, a partly entered time was saved as midnight, and clearing the end date while "Set end date" was on removed it. Now Save is blocked, and the field shows "Enter a complete date.", "Enter a complete time." or "This field is required" until it is filled in or "Set end date" is turned off.

- [#7060](https://github.com/saleor/saleor-dashboard/pull/7060) [`e26dffe`](https://github.com/saleor/saleor-dashboard/commit/e26dffe99d1638a44ed6e02974423cb2af6fb538) Thanks [@mirekm](https://github.com/mirekm)! - Saving a voucher no longer reports success when the save failed, and a rejected voucher update no longer lets the rest of the save go through. Previously a request the API rejected as a whole (for example an emptied usage limit) showed "Voucher updated" without saving anything, and replacing a code with one that already exists deleted the voucher's original code even though the save failed. Now the voucher's details are saved first, and channel values, code removals and catalogue changes are saved only after that succeeds. A rejected request shows "Couldn't save voucher". If the details are saved but a later part is rejected, the toast says "Some changes weren't saved", the Savebar lists what is still unsaved, and saving again doesn't resend codes that were already added.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - The voucher setup checklist counts each new code once. Previously, codes added on Create voucher, or added to a saved voucher that had no codes yet, were counted twice, so one code showed as "2 codes ready". Now the checklist shows the number of codes you added.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - Switching a saved free shipping voucher to another scope and back to Free shipping no longer leaves "Unsaved changes: General settings" behind. Previously the form recorded a different voucher type than the one the voucher loaded with, so Save stayed on and leaving the page asked about unsaved changes even after saving.

- [#7071](https://github.com/saleor/saleor-dashboard/pull/7071) [`a44bd91`](https://github.com/saleor/saleor-dashboard/commit/a44bd91259cdd8c9d10a7e1f644d0049bec0d1d8) Thanks [@mirekm](https://github.com/mirekm)! - The voucher list's Started filter now uses your time zone. Previously the date and time you picked were read as UTC, so outside UTC "Started after" and "Started between" included or left out vouchers near the edges of the range. A "between" range with only one date entered also made the list fail to load; now it filters by the date you entered. Date ranges in other list filters, such as the order and customer date filters, no longer fail on a half-filled range either.

- [#7062](https://github.com/saleor/saleor-dashboard/pull/7062) [`ecde529`](https://github.com/saleor/saleor-dashboard/commit/ecde529e6f33b8028e8414e93f5726fe95cb2a7e) Thanks [@mirekm](https://github.com/mirekm)! - A voucher whose usage limit is used up now shows "Used up" instead of "Active". Previously the voucher list and the voucher page looked only at the dates, so a voucher that could no longer be redeemed was labeled Active, and the Redemptions card said it was redeemable now, although the Expired filter listed it. Now the list, the voucher header, the Schedule card and each channel show "Used up", and the Redemptions card says the usage limit is reached. A voucher that hasn't started yet still shows as Scheduled, and an ended one as Ended, as in the Status filter. A saved usage limit of 0 now shows as a limit of 0, not as no limit.

- [#7058](https://github.com/saleor/saleor-dashboard/pull/7058) [`11c6157`](https://github.com/saleor/saleor-dashboard/commit/11c6157d0816dd062a65de1e6db4786bf8b64edd) Thanks [@mirekm](https://github.com/mirekm)! - Vouchers now check discount values, usage limits and minimum quantities before saving, and show the problem next to the field. Previously a percentage above 100 could be saved after switching from a fixed amount, a very small percentage was saved as 0%, fractional limits and quantities were silently rounded down, a usage limit of 0 was accepted, and a value the API rejected could leave a half-saved voucher behind. Now percentages must be above 0 and at most 100 with up to 3 decimal places, fixed amounts must be above 0, and usage limits and minimum quantities must be whole numbers of 1 or more.

- [#7064](https://github.com/saleor/saleor-dashboard/pull/7064) [`cf4dceb`](https://github.com/saleor/saleor-dashboard/commit/cf4dceb43a1ae5f5592f3ef7c114dc88e1e6a180) Thanks [@mirekm](https://github.com/mirekm)! - Variants assigned to a voucher now show their own name in the Variant column, such as "S", before the voucher is saved. Previously, on Create voucher and for newly assigned variants on a saved voucher, the column repeated the product name ("Monospace Tee: S") next to the Product column, and switched to the variant's own name only after saving.

## 3.23.42

### Patch Changes

- [#7042](https://github.com/saleor/saleor-dashboard/pull/7042) [`3de9319`](https://github.com/saleor/saleor-dashboard/commit/3de931965ebb71403de1ab0184c1532ab97c52b1) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The installed extensions list now shows when Saleor's circuit breaker has stopped or is limiting an app's synchronous webhooks. Apps with paused webhooks get a red "Webhooks paused" badge, and apps being checked after failures get an orange "Webhooks recovering" badge. Hover or focus a badge to see what it means and when the state started. Healthy apps show no badge.

- [#7043](https://github.com/saleor/saleor-dashboard/pull/7043) [`76a8bb4`](https://github.com/saleor/saleor-dashboard/commit/76a8bb4d9e7c387ccb4a29f161db2d32a8ff8521) Thanks [@mirekm](https://github.com/mirekm)! - Home widget tabs show the app's own logo beside the tab name when the app has one, at the name's height and with the usual small-icon rounding. Tabs for apps without a logo have no icon. The logo fades on inactive tabs, matching the label.

- [#7041](https://github.com/saleor/saleor-dashboard/pull/7041) [`858bb7b`](https://github.com/saleor/saleor-dashboard/commit/858bb7be43cd29d0b05b762d0de149b07d59ee51) Thanks [@mirekm](https://github.com/mirekm)! - The main navigation adapts to the screen width. On desktop, you can collapse the sidebar to an icon rail with the button next to the logo or with Cmd/Ctrl+B, and the dashboard remembers your choice. In the rail, every icon has a tooltip, and sections open their pages in a flyout. On tablets, the rail is always shown so pages keep their width, and the logo opens the full navigation over the page. On phones, an app bar with the menu button, logo, and search replaces the narrow column that held only the menu button. The navigation drawer slides in, can be swiped closed, closes after you follow a link, and has larger touch targets. "Go to Saleor Cloud" moved from a hover-only icon in the sidebar header to the account menu.

- [#7047](https://github.com/saleor/saleor-dashboard/pull/7047) [`9dc500a`](https://github.com/saleor/saleor-dashboard/commit/9dc500a81983ab0d5718c79ba7d7c84caf08acf1) Thanks [@mirekm](https://github.com/mirekm)! - Keep long product names and SKUs inside their columns on the fulfill order page, and show the full value in a tooltip when it is clipped.

- [#7045](https://github.com/saleor/saleor-dashboard/pull/7045) [`7f6e9b0`](https://github.com/saleor/saleor-dashboard/commit/7f6e9b06e69b78febc9cc6f39ceaff481215959e) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The payment pill in the order list and in search results now reflects the order's charges and refunds. Previously, orders paid through the Transactions API only showed "Unpaid", "Partially paid", or "Fully paid", even when a charge was pending or money had been refunded. They now also show "Pending", "Authorised", "Partially authorised", "Partially refunded", and "Fully refunded". The dashboard no longer queries the deprecated `Order.paymentStatus` field.

- [#7022](https://github.com/saleor/saleor-dashboard/pull/7022) [`453a8fa`](https://github.com/saleor/saleor-dashboard/commit/453a8fae0ae25a2660ab8ca38e2a288a78a65613) Thanks [@offx366](https://github.com/offx366)! - Keep the current order list page and filters when returning from an order with the Dashboard back arrow.

- [#7040](https://github.com/saleor/saleor-dashboard/pull/7040) [`cf6004e`](https://github.com/saleor/saleor-dashboard/commit/cf6004e34cc67b15bee2b92d1b7134d85f398665) Thanks [@mirekm](https://github.com/mirekm)! - Fix remembering the language you were translating into when you open another object's translations, including after you log out and back in. If no language has been chosen yet, Translate opens the language list.

## 3.23.41

### Patch Changes

- [#7026](https://github.com/saleor/saleor-dashboard/pull/7026) [`ab51f7f`](https://github.com/saleor/saleor-dashboard/commit/ab51f7f1859af843d7bc2d93766fdced78be2a34) Thanks [@mirekm](https://github.com/mirekm)! - Variant bulk edit no longer shows an "Add variant" button. In bulk edit the button only moved focus to the empty last row, where you add variants by typing. The button is still shown on the product page, where it opens the variant create page.

- [#7027](https://github.com/saleor/saleor-dashboard/pull/7027) [`d482164`](https://github.com/saleor/saleor-dashboard/commit/d482164b789d3dea174d8cdcca96dcb4a68be92c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Plain text attribute inputs whose value is an `http` or `https` link now show a button that opens the link in a new tab.

- [#7025](https://github.com/saleor/saleor-dashboard/pull/7025) [`8c08937`](https://github.com/saleor/saleor-dashboard/commit/8c089377901db57db655d83c863547a34a41b042) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Show a color preview next to plain text attribute inputs whose value is a hex color, such as `[#111](https://github.com/saleor/saleor-dashboard/issues/111)` or `#fafafa`.

- [#7028](https://github.com/saleor/saleor-dashboard/pull/7028) [`c4877ae`](https://github.com/saleor/saleor-dashboard/commit/c4877aeeef7934c9dc0355bc6caca58c1bbbdce8) Thanks [@mirekm](https://github.com/mirekm)! - Models now show their slug next to their name (under it when a reference list row is narrow), so models that share a name can be told apart. The slug appears in the Assign Model picker, in both single and multiple selection, and on models assigned to a reference attribute: the reference list (list and packed views), the single-reference chip, and the list filter, which now also matches slugs.

- [#7029](https://github.com/saleor/saleor-dashboard/pull/7029) [`309bc83`](https://github.com/saleor/saleor-dashboard/commit/309bc83d73dd441f7fa3491f6ced4d5556465136) Thanks [@mirekm](https://github.com/mirekm)! - Searching in the model, category and collection pickers now shows progress. Previously, nothing indicated that a search was running, which on a slow connection made the picker look unresponsive. Now a spinner appears in the search field while you type and until results arrive. On slow responses, the previous results stay visible but dimmed in the meantime.

- [#7034](https://github.com/saleor/saleor-dashboard/pull/7034) [`e50d48c`](https://github.com/saleor/saleor-dashboard/commit/e50d48ca493baf867842da10f89bb3263658fb89) Thanks [@lkostrowski](https://github.com/lkostrowski)! - You can now make a product variant unavailable for purchase in a single channel without losing its prices. The variant Pricing card (on both the variant details and create pages) has an "Available for purchase" toggle for each channel. Channels where the variant is unavailable show an "Unavailable for purchase" status.

  In the product variants datagrid, the per-channel "Available" checkbox now sets this flag. Before, unticking it deleted the variant's channel listing and its prices, and ticking it again recreated the listing at price 0. Now unticking hides the variant from customers and keeps its prices, which are shown muted. To remove a variant from a channel completely, use "Manage channels" on the variant page.

  Requires Saleor 3.23.42 or later.

- [#6995](https://github.com/saleor/saleor-dashboard/pull/6995) [`d1f1951`](https://github.com/saleor/saleor-dashboard/commit/d1f1951043d2aea30ad5ebcf47afe072fa94ee1c) Thanks [@mirekm](https://github.com/mirekm)! - A warehouse can be set up from its own page: assign channels, link shipping zones that share a channel, and follow the setup checklist until the warehouse can sell stock. Pickup is now a single "Offer pickup" setting that replaces public and private stock. The warehouse list shows whether its stock can be sold, the city and country, and a pickup label when pickup is on. New warehouses are created from the list, and deleting one names the stock and channels it removes. The shipping zone page only offers warehouses that share one of its channels, and removing a channel that would unlink warehouses from shipping zones asks for confirmation first.

## 3.23.40

### Patch Changes

- [#7012](https://github.com/saleor/saleor-dashboard/pull/7012) [`5a111dc`](https://github.com/saleor/saleor-dashboard/commit/5a111dc93783015f9e718f1e2c077a865b6f1d0f) Thanks [@peelar](https://github.com/peelar)! - Prevent duplicate members in permission groups before saving by disabling already assigned members in the picker.

- [#7013](https://github.com/saleor/saleor-dashboard/pull/7013) [`c4de934`](https://github.com/saleor/saleor-dashboard/commit/c4de934b97dc9483e9dc76074f1bccb6ae7a5f30) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Update the Macaw UI component library to version 3. Dialogs, popovers, dropdown menus, and tooltips now use newer Radix UI versions. The dashboard should look and behave the same.

- [#6999](https://github.com/saleor/saleor-dashboard/pull/6999) [`7eb51b4`](https://github.com/saleor/saleor-dashboard/commit/7eb51b46d0bf68eb0035c7d153391ad90d989038) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Deprecated apps with an official replacement now show a "Migrate" button in the installed extensions list. It opens the installation of the replacement app: SMTP → Customer Emails, Product Feed → Google Merchant Center. The button is shown only to staff who can manage apps.

- [#7014](https://github.com/saleor/saleor-dashboard/pull/7014) [`e34cd91`](https://github.com/saleor/saleor-dashboard/commit/e34cd91db8cd51ed9cbd69374b4f3bdb61c0285f) Thanks [@mirekm](https://github.com/mirekm)! - On the order page, discounted Unit price and Total cells now always show the small dot that marks them as clickable for a price breakdown. Before, the dot was missing in the order line grid and in the Total column of the fulfillment grids, even though clicking those cells opened the breakdown.

- [#7014](https://github.com/saleor/saleor-dashboard/pull/7014) [`e34cd91`](https://github.com/saleor/saleor-dashboard/commit/e34cd91db8cd51ed9cbd69374b4f3bdb61c0285f) Thanks [@mirekm](https://github.com/mirekm)! - Discounted unit prices and totals in the order line grids no longer overlap the currency code. The crossed-out original price is now always shown, in a smaller muted font, and currency codes in price cells use the same secondary style. The price columns are a bit wider by default, and when a cell is still too narrow the currency code moves onto the price as a symbol (for example `$10,450.00`) so both prices stay readable.

- [#6929](https://github.com/saleor/saleor-dashboard/pull/6929) [`748b46a`](https://github.com/saleor/saleor-dashboard/commit/748b46a54cef548f891bf202c74021149efc927e) Thanks [@vojtesa](https://github.com/vojtesa)! - Add a "Delivery" column to the orders list. Each order now shows a tag indicating how it is delivered: "Shipping" for a shipping method and "Pickup" for collection at a warehouse (click & collect). Orders without a delivery method, such as draft or digital orders, show a dash. On the order page, a pickup order shows Pickup with the collection point name in the summary, and the customer card shows a "Pickup location" section with the location name, whether stock can come from other warehouses, and its address, instead of "Shipping address". The warehouses list shows a Pickup label on locations customers can collect from.

- [#7005](https://github.com/saleor/saleor-dashboard/pull/7005) [`8b0e4c9`](https://github.com/saleor/saleor-dashboard/commit/8b0e4c9875779dd5395c243f50ab31abb0616c84) Thanks [@mirekm](https://github.com/mirekm)! - Storybook stories that show read-only rich text, such as product media translations, failed to load with "require is not defined", which stopped Chromatic from publishing builds. They now load, and the `react-editor-js` package is no longer a dependency.

- [#6952](https://github.com/saleor/saleor-dashboard/pull/6952) [`0ee605b`](https://github.com/saleor/saleor-dashboard/commit/0ee605ba9c46974f17ba28765d2dcc0fef43cbd0) Thanks [@EugenBodanov](https://github.com/EugenBodanov)! - Add product media to the translation context switcher and provide a dedicated media translation screen with a preview and an Alt text field. Staff with Manage translations permission can translate media, including for unpublished products, without changing the original alt text.

- [#7009](https://github.com/saleor/saleor-dashboard/pull/7009) [`37f8fdd`](https://github.com/saleor/saleor-dashboard/commit/37f8fddb3f0009b0d5cd7719f375956a32cdea4b) Thanks [@mirekm](https://github.com/mirekm)! - Clearing a translated field and saving it now resets the field to untranslated, so storefronts fall back to the original language. Previously the field was saved as an empty value, and storefronts showed a blank instead of the original text. This applies to product, category, collection, sale, voucher, and shipping method names, page titles, SEO fields, slugs, and the text of text attribute values on product, variant, and page translations. Translations already saved as blank can be reset the same way: click Edit on the field and save it without typing. Attribute names, attribute value names, variant names, menu item names, and media alt text still save as empty values because the API cannot remove them yet.

- [#7010](https://github.com/saleor/saleor-dashboard/pull/7010) [`621ffed`](https://github.com/saleor/saleor-dashboard/commit/621ffed6a7eb4e766a2ef2f0c26f68a82f412457) Thanks [@mirekm](https://github.com/mirekm)! - Translation fields saved as empty now show a hint that your storefront may display a blank instead of the original. In bulk edit, Save is available whenever an item has such fields and resets them along with your edits, so the storefront shows the original language again. Leaving bulk edit without saving keeps them as they were and does not warn about unsaved changes. Fields that can't be reset to the original yet (variant names, menu item names, media alt text, attribute names, and attribute value names) show a warning when they are saved as empty or about to be saved empty, until the API supports resetting them.

- [`8e14543`](https://github.com/saleor/saleor-dashboard/commit/8e1454319aabce8a60ca5a24fb6ef17faa1ba49c) Thanks [@peelar](https://github.com/peelar)! - Fix product thumbnails appearing against the card edge on the order return page. Thumbnails now align with the Product column heading.

## 3.23.39

### Patch Changes

- [#6986](https://github.com/saleor/saleor-dashboard/pull/6986) [`38c0c57`](https://github.com/saleor/saleor-dashboard/commit/38c0c570db62fdad1f21220ea571c6af158fb60b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Apps can now mark themselves as deprecated, and the dashboard shows it. The installed extensions list, the app page, and the app's manage page show the app's deprecation message. Installing a deprecated app shows the message and asks you to confirm before you can install it. Deprecated apps keep working as before. Requires Saleor 3.23.38 or later.

- [#6973](https://github.com/saleor/saleor-dashboard/pull/6973) [`07af74d`](https://github.com/saleor/saleor-dashboard/commit/07af74da834e74374219d61d8990cf00feba782c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Cmd+K now has "Copy … ID" actions for the page you are on. On orders and draft orders, you can also copy the order number. On a product variant, you can copy both the variant ID and its product ID. Other detail pages (customers, collections, categories, gift cards, vouchers, discounts, models, model types, structures, channels) get a "Copy … ID" action too. The copied value is the GraphQL ID used by the API, and a toast confirms the copy.

- [#6939](https://github.com/saleor/saleor-dashboard/pull/6939) [`f9093f2`](https://github.com/saleor/saleor-dashboard/commit/f9093f26918a1e1e508b851e07e47594606491df) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Draft order errors now disappear once the missing details are filled in.

  Clicking "Finalize" on an incomplete draft order marks the missing billing address, shipping address and shipping method. Those errors come from the `draftOrderComplete` result, which Apollo keeps until the mutation runs again, so they stayed on screen even after the customer, addresses and carrier had been picked. Each of them is now dropped as soon as the draft actually carries the data it was complaining about.

- [#6941](https://github.com/saleor/saleor-dashboard/pull/6941) [`e215f89`](https://github.com/saleor/saleor-dashboard/commit/e215f8964034fc5a6c202cc6677ef2eb4fb6ff5b) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Draft orders that don't need shipping no longer warn about missing shipping methods.

  A draft made up entirely of non-shippable products (digital goods, for instance) has no shipping methods to offer, so the draft page warned that the destination country was unavailable for the channel and listed it under "You will not be able to finalize this draft because:". Finalizing such an order never checks shipping at all, so the warning named a blocker that did not exist. The alert is now limited to drafts that actually require shipping; the inactive-channel and no-products alerts are unchanged.

- [#6949](https://github.com/saleor/saleor-dashboard/pull/6949) [`19b5bb1`](https://github.com/saleor/saleor-dashboard/commit/19b5bb142e427fabaa1ae2cd0d921bc360bb7152) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The Product Rating field on the product details page is now marked as deprecated. Product rating will be removed in the next minor version — create a numeric "rating" attribute instead. The field still works for now.

- [#6982](https://github.com/saleor/saleor-dashboard/pull/6982) [`0f14255`](https://github.com/saleor/saleor-dashboard/commit/0f14255e13201394c68017ecd656c8c9cd269937) Thanks [@peelar](https://github.com/peelar)! - Fixed the feedback button staying hidden even when its survey loaded successfully. The button now appears when feedback is available, including surveys configured to match the feedback button, and stays hidden in production when surveys are blocked or unavailable. Local development continues to show the feedback button without analytics configuration.

- [#6983](https://github.com/saleor/saleor-dashboard/pull/6983) [`d1510fb`](https://github.com/saleor/saleor-dashboard/commit/d1510fbe36a2f6cbab2a335d6518a862e77bde95) Thanks [@mirekm](https://github.com/mirekm)! - Rich text fields, such as product descriptions, now use the same border as other form fields. Before, that outline looked thicker than name fields and text boxes.

- [#6991](https://github.com/saleor/saleor-dashboard/pull/6991) [`a37698e`](https://github.com/saleor/saleor-dashboard/commit/a37698e9ed566a686a87d8c9890e9807a9393ea8) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Checkout stock reservation in order settings is now toggled with "Enable checkout stock reservation" checkboxes for authenticated and anonymous users. Previously you had to clear the duration input to turn reservation off, which wasn't obvious. Unchecking now saves `0` (reservation disabled) and hides the input; checking shows the input prefilled with a default (400 minutes for authenticated users, 200 for anonymous users).

## 3.23.38

### Patch Changes

- [#6978](https://github.com/saleor/saleor-dashboard/pull/6978) [`8d00479`](https://github.com/saleor/saleor-dashboard/commit/8d0047902dbe7ad12077f33948d61ac40010999b) Thanks [@mirekm](https://github.com/mirekm)! - Customer emails in Configuration → Notifications now open the Customer Emails app, where shopper messages can follow the language they checked out in. If this shop still has the older SMTP app installed, it appears on the same card, marked Deprecated, so you can open it or switch over.

  Notification links and app redirects identify installed apps by their identifier, falling back to the manifest URL only when the identifier is missing. Apps with the same name or a conflicting identifier are no longer mistaken for the intended app.

- [#6979](https://github.com/saleor/saleor-dashboard/pull/6979) [`be83464`](https://github.com/saleor/saleor-dashboard/commit/be8346489ee25aeb9a6430fc2841a7bd3fac183a) Thanks [@peelar](https://github.com/peelar)! - Fixed sidebar overflow and an unresponsive feedback button. Account names now truncate to leave room for both footer buttons, and feedback appears only when its survey is ready.

## 3.23.37

### Patch Changes

- [#6974](https://github.com/saleor/saleor-dashboard/pull/6974) [`e4a5acd`](https://github.com/saleor/saleor-dashboard/commit/e4a5acd3190e37033ff103b583dfded7759624a9) Thanks [@mirekm](https://github.com/mirekm)! - Bulk edit now saves every variant you filled in, not just one. An empty row stays at the bottom, ready for the next variant, so you do not have to click Add variant. That empty row is not saved until you type something. On a selected number or price cell, typing replaces the current value instead of adding onto it.

## 3.23.36

### Patch Changes

- [#6962](https://github.com/saleor/saleor-dashboard/pull/6962) [`8d678ea`](https://github.com/saleor/saleor-dashboard/commit/8d678ea217a17187e3bc3dda03df468f3a826617) Thanks [@mirekm](https://github.com/mirekm)! - Long rich text stays shortened until you edit it or choose Show all. Descriptions, such as a product description, stay about twice as tall as an attribute value. The fade appears only when text is actually cut off.

- [#6962](https://github.com/saleor/saleor-dashboard/pull/6962) [`8d678ea`](https://github.com/saleor/saleor-dashboard/commit/8d678ea217a17187e3bc3dda03df468f3a826617) Thanks [@mirekm](https://github.com/mirekm)! - Reference attributes on products, variants, models, and customers now use the same card. Multi-value attributes start as folded, so a long list does not take over the page. Open a group to reorder the references in a list. Switch between a list and chips. That choice, and which groups you left open, is remembered for the type — Shoes stay consistent across Shoes, and stay separate from Bags (if that's a different type), variants, models, and customers.

- [#6943](https://github.com/saleor/saleor-dashboard/pull/6943) [`1b1ad3b`](https://github.com/saleor/saleor-dashboard/commit/1b1ad3b7c7617c281a011c63b0eef417427971be) Thanks [@peelar](https://github.com/peelar)! - Added a global feedback button to the sidebar on cloud instances where product analytics is enabled, making it possible to open PostHog feedback surveys from anywhere in the Dashboard.

- [#6934](https://github.com/saleor/saleor-dashboard/pull/6934) [`248fb36`](https://github.com/saleor/saleor-dashboard/commit/248fb36e81c1bcdb3678b38b9838843feb7bf4a9) Thanks [@mirekm](https://github.com/mirekm)! - Fix how order value shipping handles long carrier method names. Now the name is truncated (full text on hover), and **Change** sits next to Shipping instead of linking the raw method string.

- [#6968](https://github.com/saleor/saleor-dashboard/pull/6968) [`9835b91`](https://github.com/saleor/saleor-dashboard/commit/9835b91354d09654231092e8222da101b7825fb2) Thanks [@mirekm](https://github.com/mirekm)! - For a simple product, shipping weight is in General information and is used to calculate shipping rates. The unit is the shop default, set with shipping zones, not on the product.

## 3.23.35

### Patch Changes

- [#6951](https://github.com/saleor/saleor-dashboard/pull/6951) [`a1c34ce`](https://github.com/saleor/saleor-dashboard/commit/a1c34ce380cabaa737211c52f907ad16cdde927a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The customers list now offers "Company name" and "External reference" columns in the column picker. Company name comes from the customer's default billing address. Both columns are hidden by default — enable them from the column picker to have them persist in your list settings.

  Column headers that the API cannot order by no longer respond to clicks or show a sort arrow. Previously, clicking such a header (for example "Content type" on the models list) wrote a sort into the URL and drew a sort direction arrow while the rows stayed in their original order.

- [#6950](https://github.com/saleor/saleor-dashboard/pull/6950) [`c4b4306`](https://github.com/saleor/saleor-dashboard/commit/c4b43061b87b7a5a283c52f504700fbf06b78ae7) Thanks [@peelar](https://github.com/peelar)! - Prevent the unsaved changes dialog from appearing after successfully creating a discount.

- [#6959](https://github.com/saleor/saleor-dashboard/pull/6959) [`fbef31b`](https://github.com/saleor/saleor-dashboard/commit/fbef31bccec2420a3e25bcfab23b565ed543614e) Thanks [@mirekm](https://github.com/mirekm)! - Products can be added to an order again when their variants priced in the order's channel are not among the first 50 variants. Previously, the "Add products" dialog loaded only the first 50 variants of a product and hid the product entirely when none of them had a price in the channel, so those products could not be added at all.

  The dialog now loads the variants assigned to the order's channel for such products and shows them, with "Load more variants" fetching only channel variants. This is a temporary workaround until Saleor core can filter a product's variants by their channel listing; the dashboard will drop it once that exists.

- [#6955](https://github.com/saleor/saleor-dashboard/pull/6955) [`20f1769`](https://github.com/saleor/saleor-dashboard/commit/20f17693233be697115c4cc16639b04397ca4c02) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The Docker image now serves the dashboard's HTML with `Cache-Control: no-cache`. Previously, after upgrading the image (for example in Saleor Core's `.devcontainer` setup), the browser could keep reusing the cached HTML of the previous release. It then requested files that no longer existed and crashed with "Unable to preload CSS". Now the browser checks for a new version on every load, so it always gets the current release.

## 3.23.34

### Patch Changes

- [#6935](https://github.com/saleor/saleor-dashboard/pull/6935) [`3096c22`](https://github.com/saleor/saleor-dashboard/commit/3096c22f290fcf7f2825dc398283f8c89e0e02e2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed logging in with an external authentication plugin (OpenID Connect, "Login with Saleor Cloud") failing with "You don't have permission to login". The external login and external token refresh mutations asked for user data that only an already-authenticated request may read, so Saleor rejected them. They now request the same minimal user payload as before 3.23.33, and existing SSO sessions no longer get logged out on reload.

## 3.23.33

### Patch Changes

- [#6891](https://github.com/saleor/saleor-dashboard/pull/6891) [`74c10cc`](https://github.com/saleor/saleor-dashboard/commit/74c10cc748e693a1c9cf9f60716a7425b203d636) Thanks [@offx366](https://github.com/offx366)! - Prevent touch scrolling over datagrid rows from opening the row under the finger.

- [#6913](https://github.com/saleor/saleor-dashboard/pull/6913) [`3ac2924`](https://github.com/saleor/saleor-dashboard/commit/3ac2924c55015c4182839f49d528e506bd9f5825) Thanks [@vojtesa](https://github.com/vojtesa)! - Improved the Czech translation of the Dashboard: coverage of `locale/cs.json` grows from ~45 % to **100 %** of all translatable messages. Adds more than 2 600 new Czech translations and refines around 900 existing ones — fixing leftover English fragments, inconsistent terminology (e.g. "Stav vyřízení" → "Stav objednávky", "dopravní oblast" → "doručovací zóna") and noun declension issues.

- [#6922](https://github.com/saleor/saleor-dashboard/pull/6922) [`7e93191`](https://github.com/saleor/saleor-dashboard/commit/7e9319173cc7d0a1490e5327954bd82257416c8c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Buttons and accordions across the dashboard now use the current design system instead of the legacy one. The change is visual only — some buttons are slightly smaller with rounder corners, and their labels are a touch bolder. Affected surfaces: the 404 page, translation field rows, list toolbars (Remove/Unassign), and the product export dialog.

- [#6865](https://github.com/saleor/saleor-dashboard/pull/6865) [`232aa70`](https://github.com/saleor/saleor-dashboard/commit/232aa708920f7b7af685c8a1dce4dd0b0f163f98) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Model types can now carry an icon and a colour, so they are recognisable at a glance instead of being told apart by name alone.

  Pick one from the icon control next to the name on a model type's edit page: search the full Lucide set, choose one of six colours, and save with the rest of the form. "Reset" clears it again.

  The icon then follows the model type everywhere it appears — sidebar pins and the pin manager, the model list tabs and its "Type" column, the model type list, the type picker and pin dialogs, and the chips of model references on other entities. Model types without an icon render a neutral fallback, so nothing shifts when one is configured.

  Storage is public metadata on `PageType`, under `dashboard-icon-name` and `dashboard-icon-color`.

- [#6917](https://github.com/saleor/saleor-dashboard/pull/6917) [`23ae7aa`](https://github.com/saleor/saleor-dashboard/commit/23ae7aa212ee02e5744003f28cc066534c046528) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Now the installed extensions list makes freshly added extensions easier to spot. After an extension finishes installing, its row gets a one-off accent highlight that sweeps in from the left — so you can find it even when alphabetical sorting drops it in the middle of the table. Extensions installed in the last 48 hours also get a "New" badge next to their name.

- [#6930](https://github.com/saleor/saleor-dashboard/pull/6930) [`7480dbe`](https://github.com/saleor/saleor-dashboard/commit/7480dbefe9c8c90c3c0f648bdc644172903a149f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Now "Open product details" in order lines opens a working link when the Dashboard is mounted under a sub-path (e.g. `/dashboard/`). Previously the new tab dropped the mount point and landed on a 404. The same fix applies to the channel catalog "view products" links.

- [#6914](https://github.com/saleor/saleor-dashboard/pull/6914) [`aa79e5b`](https://github.com/saleor/saleor-dashboard/commit/aa79e5be2280348308f857ede62d8369674255cc) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Now the Dashboard fetches the signed-in user once when you log in, instead of twice. Previously `tokenCreate` returned the user and then a separate `UserDetails` request fetched the same user again before the app could render. The login mutations now return the full user and seed the Apollo cache, removing one round trip from the login path.

## 3.23.32

### Patch Changes

- [#6886](https://github.com/saleor/saleor-dashboard/pull/6886) [`9cf70fb`](https://github.com/saleor/saleor-dashboard/commit/9cf70fbbc3bf88fed2e5de8cc3c64854f7c80f46) Thanks [@mirekm](https://github.com/mirekm)! - Account Settings is now a personal workspace: edit your profile, manage sidebar pins and extension widgets, and reset your password from there.

- [#6885](https://github.com/saleor/saleor-dashboard/pull/6885) [`ab25a8d`](https://github.com/saleor/saleor-dashboard/commit/ab25a8d2549550ea36687e328728b2766fbad8c0) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Fixed replacing or clearing a file attribute value failing with a permission
  error for users without attribute-management permissions. The dashboard no
  longer calls `attributeValueDelete` before saving products, variants, and
  models — Saleor 3.23.30 and above clean up the detached file value as part of the
  update itself, and on older versions the update still succeeds.

- [#6911](https://github.com/saleor/saleor-dashboard/pull/6911) [`44acb02`](https://github.com/saleor/saleor-dashboard/commit/44acb02504202519d88babf161b404ffd6a77751) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Pinned fullscreen home widgets now appear as their own rows under the sidebar Home section, so you can open one directly instead of going to Home first and picking its tab.

- [#6902](https://github.com/saleor/saleor-dashboard/pull/6902) [`1730bc6`](https://github.com/saleor/saleor-dashboard/commit/1730bc6b359cbcfcd79602451cf1a5f06da87330) Thanks [@mirekm](https://github.com/mirekm)! - Staff emails now has a **New order alerts** list. Merchants can choose which staff members get an email when a customer completes checkout.

  Find it under Configuration → Notifications → Staff emails. Assign or remove people there; the list saves immediately and is separate from the SMTP save bar. Draft orders completed in the Dashboard are not included.

- [#6905](https://github.com/saleor/saleor-dashboard/pull/6905) [`3760736`](https://github.com/saleor/saleor-dashboard/commit/37607369104aa2621144eb68c76a01f9cff85d93) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed the browser freezing when adding a value inline to a swatch attribute. The inline add row
  handed its colour picker a fresh empty error object on every render, and the picker keys an
  effect on that object — so each render wrote the colour back into the form, which triggered
  another render, in an unbounded loop. The error object is now stable.

## 3.23.31

### Patch Changes

- [#6888](https://github.com/saleor/saleor-dashboard/pull/6888) [`ae4e4d2`](https://github.com/saleor/saleor-dashboard/commit/ae4e4d2c1ea1c0b3285c14af26be1973ac2f9031) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Extension URLs now accept an app's manifest identifier in place of its ID, so links can be shared between environments. `/extensions/app/saleor.app.adyen` resolves to the installed app and swaps itself for the ID form (`/extensions/app/QXBwOjE=`), keeping any deep path, query string and hash. Existing ID-based URLs are unchanged. If no installed app matches the identifier, the user lands on Explore Extensions.

- [#6868](https://github.com/saleor/saleor-dashboard/pull/6868) [`a7e18d5`](https://github.com/saleor/saleor-dashboard/commit/a7e18d581822acac48e02eface45e3bc8e8a65a4) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Rows in list views behave like real links again — middle click and right-click "Open link in new tab" work on product, order, and other datagrid rows.

- [#6883](https://github.com/saleor/saleor-dashboard/pull/6883) [`b6662d2`](https://github.com/saleor/saleor-dashboard/commit/b6662d2d273ada0cf00393e88d12a0393c462f4f) Thanks [@mirekm](https://github.com/mirekm)! - Clarify list filters and search.

  Auto-added Channel and Currency rows now show why they are required. Empty filter panels say “No filters”. List pages put docs behind a help icon instead of a subtitle.

- [#6884](https://github.com/saleor/saleor-dashboard/pull/6884) [`008207d`](https://github.com/saleor/saleor-dashboard/commit/008207d8a81bb82f73f998299189a9342d50f17f) Thanks [@mirekm](https://github.com/mirekm)! - Product pickers in list filters show thumbnails.

  Gift card Products, and any other product filter, use the same thumbnail list as product reference attributes.

- [#6889](https://github.com/saleor/saleor-dashboard/pull/6889) [`b1206c4`](https://github.com/saleor/saleor-dashboard/commit/b1206c491b86644b45c51aa7ea3023bce940d6e3) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The vendored `@saleor/sdk` copy that lived in `src/legacy-sdk` has been merged into the Dashboard
  itself. Authentication now runs on the Dashboard's own Apollo client, GraphQL documents and
  generated types instead of a second, separately generated copy of the schema.

  This is an internal refactor with no change to how you log in, but two bugs went away with it:
  a token refresh triggered while another refresh was already in flight could refresh itself in a
  loop, and logging out refetched every open query against the token that had just been cleared,
  producing a burst of authorization errors on the way to the login screen.

- [#6889](https://github.com/saleor/saleor-dashboard/pull/6889) [`b1206c4`](https://github.com/saleor/saleor-dashboard/commit/b1206c491b86644b45c51aa7ea3023bce940d6e3) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed SSO login hanging on a loading screen when running the Dashboard from a local development
  build. The OAuth callback was exchanging its single-use authorization code twice, and the losing
  request came back without a user — which reported "no permissions", logged the session out, and
  then blocked the successful login that arrived moments later.

  The code is now exchanged once per callback. Deployed builds were never affected.

- [#6893](https://github.com/saleor/saleor-dashboard/pull/6893) [`f301871`](https://github.com/saleor/saleor-dashboard/commit/f301871abf91d17594666b1e7513a3c7e06c35f8) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Vouchers no longer demand the MANAGE_PRODUCTS permission. Staff who could only manage discounts were met with a stack of "you need one of the following permissions: MANAGE_PRODUCTS" errors as soon as a voucher opened.

  Two things caused it. The voucher page ran the assign-product and assign-variant picker searches on page load, with every picker closed — those searches now wait until their dialog is opened. And product channel availability, which does require MANAGE_PRODUCTS, was requested unconditionally — it is now requested only when the signed-in user can actually read it.

  Staff without MANAGE_PRODUCTS see the Eligible products list without its Availability column, and the assign-product picker no longer filters by voucher channels, since it cannot know which channels a product is in. Nothing changes for staff who do have the permission.

  Opening a voucher is also lighter: four catalog searches no longer fire on every page load.

## 3.23.30

### Patch Changes

- [#6876](https://github.com/saleor/saleor-dashboard/pull/6876) [`ce6966f`](https://github.com/saleor/saleor-dashboard/commit/ce6966fe981257727e59166b3d8e6d2edaaf74f9) Thanks [@mirekm](https://github.com/mirekm)! - You can now filter customers by attributes.

  On the customer list, open **Conditions** and choose **Attribute**.

- [#6867](https://github.com/saleor/saleor-dashboard/pull/6867) [`e258774`](https://github.com/saleor/saleor-dashboard/commit/e2587747354d060d9ecd21c4b2d739877d9722ff) Thanks [@mirekm](https://github.com/mirekm)! - Customer types are now in the Customers sidebar.

  Open **Customers** to jump to **All**, or to a type such as **B2B** or **Default**. **Customer Types** at the bottom opens the type settings. If you only have one type, the menu stays **All** plus settings — that type is the same list as All. Types you pin on the customer list appear first; only a handful of types are listed so the menu stays short.

- [#6876](https://github.com/saleor/saleor-dashboard/pull/6876) [`ce6966f`](https://github.com/saleor/saleor-dashboard/commit/ce6966fe981257727e59166b3d8e6d2edaaf74f9) Thanks [@mirekm](https://github.com/mirekm)! - Improve filter menus so they show more choices and load on scroll.

- [#6879](https://github.com/saleor/saleor-dashboard/pull/6879) [`255a40f`](https://github.com/saleor/saleor-dashboard/commit/255a40f202cb828beaba2573be0ca3ea0042e686) Thanks [@mirekm](https://github.com/mirekm)! - General update of the main lists filtering component.

  Filters on product, customer, and other lists now open as a foldable panel. Search uses the same bordered field, with syntax hints where Saleor supports them.

  Product and variant reference filters show chips with thumbnails; variant choices are grouped under their product. Color (swatch) attributes use a color preview instead of a plain list.

  Also fixes applying color together with reference filters, and filter drafts that did not reset cleanly.

- [#6655](https://github.com/saleor/saleor-dashboard/pull/6655) [`7002c5a`](https://github.com/saleor/saleor-dashboard/commit/7002c5a246f38cf316bf15d7b61ceec9882f206d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed the product page freezing while it loads. The media card re-rendered
  itself in a loop until the product query resolved, which could lock up the tab
  on slower connections.

- [#6875](https://github.com/saleor/saleor-dashboard/pull/6875) [`070d0e6`](https://github.com/saleor/saleor-dashboard/commit/070d0e62ea0cfda70c5d440fbb0f88368847c5f4) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed the gift card code export from the Dashboard: the "Export card codes" menu item on the
  gift card list and the export dialog are gone. The feature is deprecated — `exportGiftCards` is
  removed from the 3.24 API, and on 3.23 it can still be used directly via the API.

  Bulk issuing gift cards no longer opens a follow-up dialog offering to email the codes — the
  success notification is now the only confirmation, since exporting was that dialog's only action.

- [#6655](https://github.com/saleor/saleor-dashboard/pull/6655) [`7002c5a`](https://github.com/saleor/saleor-dashboard/commit/7002c5a246f38cf316bf15d7b61ceec9882f206d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Rich text fields (product, category and collection descriptions, CMS pages, and
  rich text attributes) now support images. Pick "Image" from the editor toolbar
  and paste a link to an externally hosted image, or paste the link straight into
  the editor.

  Uploading files to Saleor media storage is not supported yet, so dragging,
  dropping or pasting an image file does nothing.

  Note: storefronts and other API clients that render rich text content need to
  handle the `image` block to display these images.

- [#6873](https://github.com/saleor/saleor-dashboard/pull/6873) [`e2fe430`](https://github.com/saleor/saleor-dashboard/commit/e2fe430fbc973e1c7663082cbf76d34fe76eb0fd) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Lists no longer crash when rows stay selected while the list shrinks.

  Selecting rows and then lowering "rows per page", bulk-deleting, or refetching fewer records could take the whole view down with "We've encountered an unexpected error". Glide tracks its row selection by index, independently of the data, so the grid reported indices that no longer pointed at a row and the list resolved them straight onto its own data. Products, collections, models, draft orders, shipping zones and gift cards were affected. Attribute and voucher lists did not crash but could put undefined entries into the selection that bulk actions run on.

- [#6871](https://github.com/saleor/saleor-dashboard/pull/6871) [`bc08ccf`](https://github.com/saleor/saleor-dashboard/commit/bc08ccf6de05d7f2062b0c68c178f399eca611e5) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed every attribute request failing against the 3.24 API. The Dashboard kept selecting
  `availableInGrid`, `filterableInStorefront` and `storefrontSearchPosition`, which 3.24 removes
  from `Attribute`, so attribute list, details and update all returned validation errors.

  Those three fields are now marked as belonging to the 3.23 schema only and are dropped from the
  request when the Dashboard is built against 3.24. On 3.23 the storefront faceted navigation
  settings keep working unchanged. Sorting the attribute list by "Use in faceted search" falls back
  to sorting by name on 3.24, where that sort field is gone too.

## 3.23.29

### Patch Changes

- [#6860](https://github.com/saleor/saleor-dashboard/pull/6860) [`408bec4`](https://github.com/saleor/saleor-dashboard/commit/408bec4285b5eddf83da056e2ae97f7df85a076f) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Discount rule reward values now keep their decimal part.

  Typing `12.55` into a rule's reward value stored `12` — the field parsed input with `parseInt`, so everything after the decimal point was dropped without any feedback. Fractional rewards below `1`, such as a `0.5%` discount, were also rejected with "Rule reward value is required". Both now work, for fixed-amount and percentage rewards alike.

- [#6701](https://github.com/saleor/saleor-dashboard/pull/6701) [`6e5cfcb`](https://github.com/saleor/saleor-dashboard/commit/6e5cfcb58a4394122d6c7faf2f81bcf0244626b7) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Staff users can now pin or hide individual app widget extensions. Manage visibility inline via hover controls next to each widget, or from the new "Extensions visibility" section on your account page. Preferences are stored per-user and pinned widgets are sorted to the top while hidden ones are not rendered.

- [#6858](https://github.com/saleor/saleor-dashboard/pull/6858) [`a262e9f`](https://github.com/saleor/saleor-dashboard/commit/a262e9fc447f267f9fc372570ce7c73a5b2cd2b7) Thanks [@ebrahim2355](https://github.com/ebrahim2355)! - Navigator (Ctrl/Cmd + K) is now announced correctly by screen readers.

  The search field used the abstract `role="input"`, declared `aria-expanded` on a role that does not support it, and pointed `aria-activedescendant` at a hardcoded `/orders/` route with no `aria-controls` to make that reference resolvable. Results put `role="option"` on a child of the element that actually received `aria-selected`, and nothing in the popup was a `listbox`. Assistive technology therefore announced neither the field as a combobox, nor the popup as a list, nor which result was highlighted.

  The field is now a `combobox` controlling a labelled `listbox`, `aria-expanded` follows the popup, and every result — action, setting, or resource row — is a single `option` node carrying its own id and `aria-selected`, so arrowing through the Navigator announces the highlighted item. The placeholder is translated too.

## 3.23.28

### Patch Changes

- [#6857](https://github.com/saleor/saleor-dashboard/pull/6857) [`f5a84f3`](https://github.com/saleor/saleor-dashboard/commit/f5a84f3afb4f9b25cd0ff75434dfb5b70ea3c282) Thanks [@mirekm](https://github.com/mirekm)! - Attribute dropdowns on products, variants, and models now keep their own option lists.

  Opening one field no longer empties or swaps another field’s values, and the list stays put after blur. Typing filters immediately; the network request stays debounced. Creating a value shows a plus so it reads as an action, not another choice.

- [#6845](https://github.com/saleor/saleor-dashboard/pull/6845) [`36f9b43`](https://github.com/saleor/saleor-dashboard/commit/36f9b4339fdb752f319618de7af708055aa06871) Thanks [@mirekm](https://github.com/mirekm)! - When adding products to a channel with the bulk publish wizard, leaving the price blank now keeps each product’s current prices instead of requiring a new price for every product.

  That means you can update stock or visibility for products already in the channel without overwriting variant prices. The review step shows current prices as placeholders, marks rows that will change, and warns before a single price would flatten different variant prices or leave unpriced variants unlisted. New products still need a price so they can be listed in the channel.

- [#6850](https://github.com/saleor/saleor-dashboard/pull/6850) [`2f34302`](https://github.com/saleor/saleor-dashboard/commit/2f343021592b8c92bb712f6fed419d3e3dd7e715) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Close the app extension popup when the app dispatches a `redirect` action to a Dashboard page. Previously the Dashboard navigated behind the popup and the popup stayed open on top of the new page.

- [#6856](https://github.com/saleor/saleor-dashboard/pull/6856) [`214da34`](https://github.com/saleor/saleor-dashboard/commit/214da341e9ebef7d528885079435800051caae44) Thanks [@mirekm](https://github.com/mirekm)! - Customers can now be grouped into customer types, each with its own set of attributes.

  Configuration has a new **Customers** section with **Customer types** and **Customer attributes**. A customer type defines the attributes its customers share, so details like tax ID, account manager, or contract tier live on the profile as proper fields instead of metadata or free-text notes. Types can be created, renamed, given a default, and have attributes assigned, reordered, or unassigned — the same way product and model types work.

  On a customer profile you can pick the type, fill in its attributes, and jump to the type's settings from the attributes card. The type also appears as a badge in the profile header, linking to that type's tab on the customer list. The customer list uses type tabs (like models) and the current `where` API for other filters.

  The customer detail page has been reorganized around this: the header carries status, type, and member-since; the main column shows channel-scoped order KPIs, recent orders, and attributes; contact details, addresses, external reference, and gift cards sit in the sidebar. Recent orders rows are clickable across the full row.

- [#6843](https://github.com/saleor/saleor-dashboard/pull/6843) [`21f82cd`](https://github.com/saleor/saleor-dashboard/commit/21f82cd3f98ba03f6a404ec10cadf1c16e7db8da) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The "Filterable in storefront" attribute setting is now marked as deprecated. A `DEPRECATED` badge next to the setting explains, on hover, that the field will be removed in Saleor 3.24 and that attribute metadata should be used instead.

  Dashboard builds running against the staging schema (`FF_USE_STAGING_SCHEMA=true`) already drop the setting entirely: the toggle and its "Position in faceted navigation" field, the "Use in faceted search" column in the attribute list, and the "Filterable in Storefront" filter are hidden, and neither `filterableInStorefront` nor `storefrontSearchPosition` is sent when creating or updating an attribute.

- [#6852](https://github.com/saleor/saleor-dashboard/pull/6852) [`6b22f12`](https://github.com/saleor/saleor-dashboard/commit/6b22f12cf4462f44ac86ca776275c771a42f7ee8) Thanks [@lkostrowski](https://github.com/lkostrowski)! - App extensions listed in the "more actions" menu (e.g. on the product page) now show the app's logo, with a placeholder icon when the app has no logo. Previously most pages rendered extension entries without any icon.

- [#6814](https://github.com/saleor/saleor-dashboard/pull/6814) [`8924d06`](https://github.com/saleor/saleor-dashboard/commit/8924d0679b2acef6154efd4bfefe41e6d2e1d1f8) Thanks [@offx366](https://github.com/offx366)! - Keep every order line in a fulfillment when selecting warehouses, so one tracking number and one customer notification can cover the whole shipment.

- [#6853](https://github.com/saleor/saleor-dashboard/pull/6853) [`c4a0350`](https://github.com/saleor/saleor-dashboard/commit/c4a0350075cc0e6d5fa82260b3b807f410a55ea9) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Support the App Bridge `redirectToApp` action. Apps can now redirect to another installed app by its manifest identifier - the Dashboard resolves the identifier to the installed app, builds its URL, appends the optional `path` and navigates in the same tab, like the `redirect` action does.

- [#6842](https://github.com/saleor/saleor-dashboard/pull/6842) [`3db7306`](https://github.com/saleor/saleor-dashboard/commit/3db73066f5c2589f9b4329174b23a402a1255315) Thanks [@lkostrowski](https://github.com/lkostrowski)! - `SEARCH_ACTION` extensions can now declare `options.aliases` — extra terms the command palette (Cmd+K) matches against, on top of the extension label and the owning app's name.

  Use it when the words a user types are not the words in your label. An action labelled "Configure Avalara" can be found by typing "taxes", "legal" or "avatax":

  ```json
  {
    "label": "Configure Avalara",
    "mount": "SEARCH_ACTION",
    "target": "POPUP",
    "url": "https://example.com/action",
    "options": {
      "aliases": ["taxes", "legal", "avatax"]
    }
  }
  ```

  Aliases are matched, never displayed, and matching is case-insensitive and typo-tolerant like the rest of the palette. The option is valid only on the `SEARCH_ACTION` mount; setting it elsewhere fails manifest validation.

- [#6849](https://github.com/saleor/saleor-dashboard/pull/6849) [`0d85545`](https://github.com/saleor/saleor-dashboard/commit/0d855450061301aeeb69cd4c2571140c5c6e835c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - `SEARCH_ACTION` extensions can now be scoped to the channel details view with `options.views: ["CHANNEL_DETAILS"]`.

  Use it for actions that only make sense while looking at one channel — a payment app's per-channel configuration, for example. The action appears in the command palette (Cmd+K) only on `/channels/<id>`, and receives that channel's id:

  ```json
  {
    "label": "Channel payment settings",
    "mount": "SEARCH_ACTION",
    "target": "POPUP",
    "url": "https://example.com/channel-config",
    "options": {
      "views": ["CHANNEL_DETAILS"]
    }
  }
  ```

  The extension is opened with `channelId` as a query param, holding the channel's global id (e.g. `Q2hhbm5lbDox`). Resolve the slug from it if you need one. As with every other view, omitting `options.views` still means the action shows everywhere.

## 3.23.27

### Patch Changes

- [#6783](https://github.com/saleor/saleor-dashboard/pull/6783) [`cde3b38`](https://github.com/saleor/saleor-dashboard/commit/cde3b38937dd7e990eb9ed92bb18f8ccaefe83cb) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Model types can now be pinned to the sidebar. Open the model list, pick a model type tab, and use the Pin button next to the search field to add it as a shortcut — clicking the pinned entry reopens the list filtered to that model type.

  Pins can go into a new Favorites section at the top of the sidebar, or into an existing section such as Catalog or Fulfillment, up to three per section. Users with permission to manage settings can also pin for the whole organization, so everyone sees the same shortcut; those pins are marked "Pinned by organization" and are removed from "Manage organization pins" in the model list's menu.

  Your own pins are listed under Navigation pins on your account page, where you can remove them at any time.

- [#6837](https://github.com/saleor/saleor-dashboard/pull/6837) [`1bff02e`](https://github.com/saleor/saleor-dashboard/commit/1bff02ee2f76b58270697a62e919540d14416e84) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Preorder is no longer part of the Dashboard UI. The preorder API is deprecated in Saleor Core and will be removed, so the Dashboard no longer reads or writes any preorder field: variant forms no longer send preorder settings or per-channel preorder thresholds, the "End preorder" dialog is gone, and order fulfillment and return screens no longer show the "still in preorder" warning. Preorder variants created through the API keep working — Core still blocks fulfilling them, and the Dashboard now surfaces that as an error message. To model pre-sales, create the planned quantity in a warehouse or turn off `trackInventory` to sell without a stock limit.

## 3.23.26

### Patch Changes

- [#6831](https://github.com/saleor/saleor-dashboard/pull/6831) [`1f2391d`](https://github.com/saleor/saleor-dashboard/commit/1f2391dcec285d5dc067e9ca6ceb574b159f9d73) Thanks [@mirekm](https://github.com/mirekm)! - Fix Assign attribute on product types: clicking the button now opens the dialog again. The same broken links on model types and warehouses are fixed too.

## 3.23.25

### Patch Changes

- [#6828](https://github.com/saleor/saleor-dashboard/pull/6828) [`998c0cf`](https://github.com/saleor/saleor-dashboard/commit/998c0cf6a8658b5cea2af8b69782b5a54a2673c9) Thanks [@mirekm](https://github.com/mirekm)! - Fix the assigned-attribute lists on product types and model types: the row checkbox no longer opens the attribute, selecting rows no longer shifts the columns, and bulk unassign is the same trash icon as the row action.

- [#6828](https://github.com/saleor/saleor-dashboard/pull/6828) [`998c0cf`](https://github.com/saleor/saleor-dashboard/commit/998c0cf6a8658b5cea2af8b69782b5a54a2673c9) Thanks [@mirekm](https://github.com/mirekm)! - Fix unassigning an attribute from a product type or model type. The confirm dialog now keeps the attribute id, so the request no longer sends `null` and the attribute is actually removed.

## 3.23.24

### Patch Changes

- [#6825](https://github.com/saleor/saleor-dashboard/pull/6825) [`cfb366f`](https://github.com/saleor/saleor-dashboard/commit/cfb366fe2e2770688b3b6fab72d5a78b98c1905b) Thanks [@mirekm](https://github.com/mirekm)! - Fix the sidebar emptying after you open your own staff / account settings page being logged-in as cloud user. Gated sections stay visible instead of disappearing once the page finishes loading.

## 3.23.23

### Patch Changes

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Category details are easier to edit in one view: general info and background image together, products you can assign or remove in the main column, subcategories in the sidebar, SEO at the bottom, and metadata from the header. Delete is in the actions menu. Save turns on only when something changed, with a short note of what will be saved.

  Creating a category or collection now opens a small dialog for name and description instead of a full page. After create, you land on the new item’s page to finish channels, SEO, media, and metadata.

  When a collection or shipping rate has no channels yet, the empty state matches inventory and delivery—with clearer guidance to assign channels.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Channel setup is faster end to end: create a channel with name, country, and currency, then finish warehouses, shipping, payments, and catalog from the channel page—including a bulk publish wizard to add products with prices and stock in one flow. You can also duplicate a channel (settings, warehouses, and shipping zones; not product listings or taxes).

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Collection details are redesigned: edit metadata from the header; manage general info, media, and products in one settings area; fold away SEO when you don’t need it; and review channel availability in the sidebar. The save bar shows what will be saved.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - On the collections list, availability uses a quieter status indicator (like products) instead of a red “No channels” label. Collections that are unpublished or have no channels show a warning style rather than an error style.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Gift card details are redesigned: balance and card details up front, assigned customer and where the card came from in the sidebar, metadata from the header, and shop gift card settings from the menu. Status matches channels—Active (green) or Inactive—instead of a red Disabled label, with matching success messages when you activate or deactivate. The activity timeline uses clearer icons and groups events by Today, Yesterday, Last 7 days, Last 30 days, and Older—the same grouping now used in order history.

- [#6821](https://github.com/saleor/saleor-dashboard/pull/6821) [`9a8517f`](https://github.com/saleor/saleor-dashboard/commit/9a8517f57a802051df21305bcbe59cd4a1a3bad0) Thanks [@mirekm](https://github.com/mirekm)! - Switching Home tabs (Pulse, Onboarding, Widgets) no longer reloads the embedded app. The last tab you opened stays ready in the background.

- [#6818](https://github.com/saleor/saleor-dashboard/pull/6818) [`bd32cb2`](https://github.com/saleor/saleor-dashboard/commit/bd32cb2dea845e12dde98a18a734d53f070cb6e6) Thanks [@mirekm](https://github.com/mirekm)! - Product and model types now match the rest of the dashboard. Create opens a short dialog (name and kind), then you finish attributes, shipping, and tax on the type page. You can create a type from the product or model list without leaving — including a dropdown next to Create product / Create model.

  Type details show how attributes appear on the product page, and creating an attribute accepts a pasted list of values. Model types use the same attribute list as product types (including required values).

- [#6818](https://github.com/saleor/saleor-dashboard/pull/6818) [`bd32cb2`](https://github.com/saleor/saleor-dashboard/commit/bd32cb2dea845e12dde98a18a734d53f070cb6e6) Thanks [@mirekm](https://github.com/mirekm)! - Creating a product is now a short dialog (name and product type). Price, inventory, and availability are finished on the product page with a setup checklist.

  The product list defaults to Product, Availability, Price, Category, Type, Last updated, and Created for new setups (existing column choices are left as they are). Delete lives in the page menu, not on the save bar.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Product variant pricing is redesigned for a clearer channel workflow:
  - **Before:** A separate Availability card managed channel assignment; Pricing was a second step below.
  - **After:** Use **Manage channels** in the Pricing card to choose where the variant is sold, then set selling and cost prices in the same place.

  You can paste prices from a spreadsheet: tab-separated selling and cost prices fill channel rows on variant create, variant edit, and simple product create. Each channel row shows whether the channel is active, inactive, or unpublished. Warehouse stock quantities also support pasting a column from a spreadsheet.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - The Promotions list is easier to scan. Each promotion shows Active, Scheduled, or Ended, with a short relative time (for example, when it started or when it ends). You can filter by status and type. The page is titled Promotions instead of Discounts.

- [#6805](https://github.com/saleor/saleor-dashboard/pull/6805) [`88dc106`](https://github.com/saleor/saleor-dashboard/commit/88dc106a8b473de6f0e24c37a3bd74581b0e8db1) Thanks [@mirekm](https://github.com/mirekm)! - Re-installing an extension that is already on your store no longer shows a duplicate-install error. The install page now says the extension is already installed and links you to open it.

  Pulse links in What's New and the homepage video announcement open Pulse directly when it is already installed, instead of sending you through the install flow again.

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Shipping zone and shipping method prices use improved price fields with spreadsheet paste. Paste a column of prices into Pricing, or paste min and max order values (tab-separated) into Order value, to fill every channel row at once. Shipping zone details are clearer, and each method only lists the channels assigned to it, with accurate totals in the method summary.

- [#6817](https://github.com/saleor/saleor-dashboard/pull/6817) [`dc4f041`](https://github.com/saleor/saleor-dashboard/commit/dc4f04178db52af03a9db06f69a2d4e6b4ed5217) Thanks [@mirekm](https://github.com/mirekm)! - Staff and customer email settings move under Configuration → Notifications: set up staff emails (default delivery or your own SMTP, plus which messages send and how they read) in one place. Open the SMTP app from Customer emails for shopper messages—instead of hunting through Extensions plugins.

- [#6817](https://github.com/saleor/saleor-dashboard/pull/6817) [`dc4f041`](https://github.com/saleor/saleor-dashboard/commit/dc4f04178db52af03a9db06f69a2d4e6b4ed5217) Thanks [@mirekm](https://github.com/mirekm)! - Invite Staff Member uses the standard modal, requires a permission group (defaults to Full Access when available), and shows clearer invite feedback. Staff list and details show status as a pill (Active / Pending invite / Not active); Activate and Deactivate live in the top nav like channels. Staff details edit metadata from the top nav modal like other entity pages, and the cogs menu includes Open in GraphiQL and Delete. Pending invites can resend a set-password link (arrives as a password reset email).

- [#6812](https://github.com/saleor/saleor-dashboard/pull/6812) [`696b6cc`](https://github.com/saleor/saleor-dashboard/commit/696b6ccf5cbd1c4d25d04aba5b7a3b615a5fec3a) Thanks [@mirekm](https://github.com/mirekm)! - Voucher create and details are redesigned so you can finish setup in one place: choose the discount scope and amount, set schedule and channels in the sidebar, and follow a setup checklist. Metadata opens from the header. The save bar shows what will be saved. Product catalogue and country changes wait until you click Save.

## 3.23.22

### Patch Changes

- [#6800](https://github.com/saleor/saleor-dashboard/pull/6800) [`ce151c1`](https://github.com/saleor/saleor-dashboard/commit/ce151c13f367136773ba4798b53d8dcd280049b5) Thanks [@mirekm](https://github.com/mirekm)! - Assign pickers no longer dead-end on an empty list. These dialogs hide rows you have already used up — products already assigned, warehouses already stocked, products with no price in the order's channel — but they did so only after fetching a page, so a page could be emptied entirely and the picker would claim nothing was left while thousands of items sat on later pages.

  Pickers now keep loading until they have rows to show. This covers collection products, voucher products/categories/collections, reference attribute values, product stock warehouses, and adding products to an order. Product pickers also gained **Select all visible products**.

- [#6792](https://github.com/saleor/saleor-dashboard/pull/6792) [`c94a753`](https://github.com/saleor/saleor-dashboard/commit/c94a753f4e92186c6fd2e7e175ddc1e3fc568db5) Thanks [@mirekm](https://github.com/mirekm)! - Homepage empty state softly promotes Saleor Pulse with a product preview video and install CTA. A dismissible bottom-left video announcement (ripple-backed) also introduces Pulse across the Dashboard.

- [#6801](https://github.com/saleor/saleor-dashboard/pull/6801) [`02abf9d`](https://github.com/saleor/saleor-dashboard/commit/02abf9dd7f7b28477ba4b8f764c31f94be4e8238) Thanks [@mirekm](https://github.com/mirekm)! - Fixed a 1px gap where the save bar border did not line up with detail page sidebars (for example on channel settings).

- [#6795](https://github.com/saleor/saleor-dashboard/pull/6795) [`6e87979`](https://github.com/saleor/saleor-dashboard/commit/6e8797979a11086899e2649de6dc0b0ac657ac8b) Thanks [@mirekm](https://github.com/mirekm)! - Fixed the Dashboard becoming unresponsive after the browser tab was left inactive for a long time, for example after closing and reopening a laptop.

  Before: returning to a long-idle tab could fire a burst of duplicate session refresh requests, and installed apps could keep running with an expired token that was never renewed.

  Now: the session is refreshed once for all pending requests, and app tokens are renewed based on when they actually expire, including an immediate catch-up when you return to the tab.

- [#6802](https://github.com/saleor/saleor-dashboard/pull/6802) [`1a920f8`](https://github.com/saleor/saleor-dashboard/commit/1a920f84a36cb88335d5b8503fc2f6c7182bd34c) Thanks [@mirekm](https://github.com/mirekm)! - Detail page headers no longer show a generic back arrow. The leading control now uses the destination section icon (for example products, orders, or configuration) with a tooltip that names where it goes, such as "All products" or "All orders".

  Before: every detail view used the same left arrow with no label, so you had to guess where back would take you.

  Now: the icon and tooltip reflect the actual parent list or hub, making cross-section navigation easier to scan.

## 3.23.21

### Patch Changes

- [#6793](https://github.com/saleor/saleor-dashboard/pull/6793) [`0d02fdb`](https://github.com/saleor/saleor-dashboard/commit/0d02fdb681a3f872267337c2741859229baeb9dc) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fix entity ids being passed double-encoded to apps opened from the command palette (Cmd+K). Actions triggered from a detail page received ids such as `UHJvZHVjdDo3Mw%3D%3D` instead of `UHJvZHVjdDo3Mw==`, so app queries failed with `Invalid ID`. Affected every entity context the `SEARCH_ACTION` mount resolves (`productId`, `orderId`, `customerId`, …).

- [#6755](https://github.com/saleor/saleor-dashboard/pull/6755) [`3374776`](https://github.com/saleor/saleor-dashboard/commit/3374776156912fdc4f6c22ff9a5b62f3bfbde0d4) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Add a `SEARCH_ACTION` extension mount that surfaces app actions in the global command palette (Cmd+K).

  Apps can register `SEARCH_ACTION` extensions to appear in the command bar with `POPUP`, `NEW_TAB`, or `APP_PAGE` targets (`WIDGET` is not supported). Actions can be scoped to specific pages via the new `options.views` manifest field (e.g. `["PRODUCT_DETAILS", "ORDER_DETAILS"]`); when omitted the action is available everywhere. When opened from an entity page, the current entity's context (e.g. product id, order id) is passed to the app just as it would be from that page's "more actions" menu. Actions are shown only when the current user holds the extension's required permissions.

- [#6786](https://github.com/saleor/saleor-dashboard/pull/6786) [`dd8da38`](https://github.com/saleor/saleor-dashboard/commit/dd8da3897e7dd619a67c46f94f4f3c5e888d034f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Configuration → Store settings now has an **API access** section with an **Allow storefront traffic** toggle, sitting between Customer accounts and Advanced.

  When the toggle is on (the default), anonymous clients and signed-in customers can call the GraphQL API directly. Turning it off restricts the API to apps and staff users — every other request is rejected with HTTP 401. Turning it off also shows what stops working: customer login and password reset, anonymous browsing and guest checkout, and schema introspection without app or staff credentials. Requires Saleor 3.23.

## 3.23.20

### Patch Changes

- [#6763](https://github.com/saleor/saleor-dashboard/pull/6763) [`c3c4202`](https://github.com/saleor/saleor-dashboard/commit/c3c4202a2c8a430f5625246adbf046b7da7ba51f) Thanks [@mirekm](https://github.com/mirekm)! - Rich text quote blocks now render as a blockquote with a left border and muted caption, instead of two bordered form fields.

- [#6782](https://github.com/saleor/saleor-dashboard/pull/6782) [`f31967a`](https://github.com/saleor/saleor-dashboard/commit/f31967ae39bd015056aec72a519d41334eced5f3) Thanks [@mirekm](https://github.com/mirekm)! - Fixed a stray "0" showing under Order value when a gift card was attached to the order but no balance was used.

- [#6778](https://github.com/saleor/saleor-dashboard/pull/6778) [`afd4c35`](https://github.com/saleor/saleor-dashboard/commit/afd4c3564116db9ca19020425f1cbaa0c3549e61) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Product media images no longer require a page refresh when the thumbnail is still being generated. Previously, when Saleor was not yet ready to serve an image, the dashboard showed a permanent "Image could not be loaded" fallback until the page was refreshed manually. Now the image is retried automatically with exponential backoff and appears as soon as it becomes available.

- [#6780](https://github.com/saleor/saleor-dashboard/pull/6780) [`2b8944d`](https://github.com/saleor/saleor-dashboard/commit/2b8944da43c5fd2864e92c7adecee0813c8dd944) Thanks [@mirekm](https://github.com/mirekm)! - Homepage fullscreen widgets (e.g. Pulse) now render edge-to-edge under the tabs, without the previous content inset.

- [#6690](https://github.com/saleor/saleor-dashboard/pull/6690) [`5549155`](https://github.com/saleor/saleor-dashboard/commit/5549155c1fbbc2d9cb6b4a9dd431d5f8c7a262e6) Thanks [@jiuyige](https://github.com/jiuyige)! - Fixed numeric attribute fields so values can be copied and pasted, making long numeric values such as EANs easier to enter without typing them manually.

- [#6773](https://github.com/saleor/saleor-dashboard/pull/6773) [`48c39da`](https://github.com/saleor/saleor-dashboard/commit/48c39da5b3e580041dfa79e79d7a5556841b47bf) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed text-based app extension mounts in detail-page widget lists being aligned against the sidebar edge instead of matching the horizontal padding of widget cards.

- [#6775](https://github.com/saleor/saleor-dashboard/pull/6775) [`7c2cc86`](https://github.com/saleor/saleor-dashboard/commit/7c2cc86a2c319e93bb770ba8e3fd9a71194b75aa) Thanks [@mirekm](https://github.com/mirekm)! - Product edit save behavior is clearer and safer:
  - The save bar lists what will be saved (details, channels, variants). Partial failures show which steps applied, and a failed save keeps the draft for retry.
  - Generated variants are staged until Save and appear in an editable draft grid (name, SKU, prices, stock).
  - Retrying after a partial failure doesn't recreates variants the API already accepted.
  - Tax class can be cleared to fall back to the product type default.
  - Clearing rating or SEO title/description now persists correctly instead of silently keeping the old values.

## 3.23.19

### Patch Changes

- [#6752](https://github.com/saleor/saleor-dashboard/pull/6752) [`7ae356f`](https://github.com/saleor/saleor-dashboard/commit/7ae356fdda0786050474c93f217f099e249c40bb) Thanks [@EugenBodanov](https://github.com/EugenBodanov)! - Add slug translation fields for products, categories, collections, and pages.

- [#6667](https://github.com/saleor/saleor-dashboard/pull/6667) [`8c919fb`](https://github.com/saleor/saleor-dashboard/commit/8c919fbe506a40d93b4f7873e91aa4449076485b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Widgets can now open a full-mode popup. A WIDGET extension can dispatch the new `openPopup` App Bridge action to open one of its app's POPUP extensions declared on the same page, passing an arbitrary JSON payload to it. This lets an app render a compact widget inline and let the user expand it into a larger popup view on demand. The popup always opens with a fresh access token and fills the full popup height.

- [#6762](https://github.com/saleor/saleor-dashboard/pull/6762) [`e49c816`](https://github.com/saleor/saleor-dashboard/commit/e49c816869c2bf13f5faeef8753d8a1e43fea26c) Thanks [@mirekm](https://github.com/mirekm)! - Fixed product variant channel price being reset to 0 when availability was turned off and back on before saving. The original price is now kept when re-enabling availability in the same edit session.

- [#6767](https://github.com/saleor/saleor-dashboard/pull/6767) [`0bf4beb`](https://github.com/saleor/saleor-dashboard/commit/0bf4beb95aed35ff62833054f4d6cd3efd25b215) Thanks [@mirekm](https://github.com/mirekm)! - Reverted the client-side product media file size pre-check introduced in the media management improvements. Oversized images are no longer blocked in the browser before upload; Saleor Core enforces the configured size limit.

## 3.23.18

### Patch Changes

- [#6753](https://github.com/saleor/saleor-dashboard/pull/6753) [`c5e5f7c`](https://github.com/saleor/saleor-dashboard/commit/c5e5f7c1c85cdc8f31489f3396a63adb56d694c3) Thanks [@mirekm](https://github.com/mirekm)! - Improved product media and file attribute uploads:
  - Dropping or selecting images shows upload previews immediately, including on an empty gallery
  - Multiple uploads report one summary notification instead of a toast per file
  - Product media can be selected and deleted in bulk
  - Reordering media is smoother, with clearer drag feedback; reordering is blocked while uploads are still in progress
  - Invalid or oversized files are rejected before upload, with a clear warning
  - File attributes (for example images on products and models) support drag and drop to upload or replace, and show a thumbnail when the file is an image

- [#6717](https://github.com/saleor/saleor-dashboard/pull/6717) [`35580bf`](https://github.com/saleor/saleor-dashboard/commit/35580bfbee58a8d4ad571a27f20934ed13abfff2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Gift cards can now be restricted to a specific customer, so that only that customer can redeem them.
  - When issuing a gift card, you can optionally pick a customer to restrict it to.
  - On the gift card details page, the card information now shows the assigned customer, with actions to assign, change, or unassign them.
  - The gift card list has a new "Assigned to" column.
  - The gift card timeline now shows when a card is assigned to or unassigned from a customer (with the acting staff member or app), and displays the old and new balance for balance reset and balance adjustment events.

- [#6751](https://github.com/saleor/saleor-dashboard/pull/6751) [`0176999`](https://github.com/saleor/saleor-dashboard/commit/0176999884852cd5509ab6eb5184ede4c568caae) Thanks [@mirekm](https://github.com/mirekm)! - Fixed settings toggle rows so links in descriptions no longer flip the setting. Refunds & returns settings now warn before leaving with unsaved changes, and Orders & fulfillment opened from the orders list returns there on cancel/back.

- [#6758](https://github.com/saleor/saleor-dashboard/pull/6758) [`80a29af`](https://github.com/saleor/saleor-dashboard/commit/80a29af5986c85b186abfc98f1538b502e234876) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed a 404 when opening the set/new password link (`/new-password`) while already signed in. Users authenticated via OIDC can now follow the link to set a password instead of hitting a "page not found" screen — the page is now reachable whether you're logged in or out.

- [#6732](https://github.com/saleor/saleor-dashboard/pull/6732) [`ed669ff`](https://github.com/saleor/saleor-dashboard/commit/ed669ff060818e33bc036d02b7edd67f1da7e825) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Order details now surface price overrides for order lines. A "Price override reason" column is available in the products table (list and matrix views, toggleable via the column picker). Opening a line's price breakdown now also works for overridden lines — even when no discount applies — and marks the base-price row as "Overridden" with the recorded reason. Lines with a breakdown (discounted or overridden) show a subtle dot on the price so they're discoverable.

- [#6751](https://github.com/saleor/saleor-dashboard/pull/6751) [`0176999`](https://github.com/saleor/saleor-dashboard/commit/0176999884852cd5509ab6eb5184ede4c568caae) Thanks [@mirekm](https://github.com/mirekm)! - Reorganized Configuration by merchant job (Store, Markets & channels, Products & catalog, Content, Shipping & delivery, Orders, Users & permissions). Store settings now use the shared Settings hub layout, with legacy webhook, stock, and address options under Advanced.

- [#6751](https://github.com/saleor/saleor-dashboard/pull/6751) [`0176999`](https://github.com/saleor/saleor-dashboard/commit/0176999884852cd5509ab6eb5184ede4c568caae) Thanks [@mirekm](https://github.com/mirekm)! - Reorganized Configuration: Store replaces Miscellaneous/Site Settings, and Refunds & returns is reached from Orders & fulfillment instead of as a separate Configuration card.

- [#6757](https://github.com/saleor/saleor-dashboard/pull/6757) [`23994f7`](https://github.com/saleor/saleor-dashboard/commit/23994f7566ddb011f078bca58de1d01a6046e128) Thanks [@xseignard](https://github.com/xseignard)! - On the order details page, fulfillment tracking numbers that are URLs are now clickable links that open in a new tab. Non-URL tracking numbers keep their plain-text display, and copying to clipboard still works in both cases.

- [#6754](https://github.com/saleor/saleor-dashboard/pull/6754) [`10ae2a8`](https://github.com/saleor/saleor-dashboard/commit/10ae2a8744005885b4ad81d79cf1dda4b76d6dfa) Thanks [@mirekm](https://github.com/mirekm)! - Dashboard stays usable with large variant catalogs: product variants load in pages with search, sibling navigation and the translations context switcher paginate instead of fetching every variant, order “add product” and Assign Variant dialogs offer Load more with clear progress, and Product Doctor walks a slim variant catalog for availability checks.

## 3.23.17

### Patch Changes

- [#6743](https://github.com/saleor/saleor-dashboard/pull/6743) [`89c5fa4`](https://github.com/saleor/saleor-dashboard/commit/89c5fa440b06763ee89e7a3e876190592d1dcbd8) Thanks [@przlada](https://github.com/przlada)! - Custom headers are now saved when creating a webhook. Previously they were only persisted when editing an existing webhook.

## 3.23.16

### Patch Changes

- [#6738](https://github.com/saleor/saleor-dashboard/pull/6738) [`0c43a5a`](https://github.com/saleor/saleor-dashboard/commit/0c43a5ad1777f3096479bdd8cb0b3cc988a34cbb) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added a "Store details" section at the top of the Site Settings page where you can edit your store's name and description. The store name was previously not editable from the dashboard, and the description had no dedicated field.

## 3.23.15

### Patch Changes

- [#6714](https://github.com/saleor/saleor-dashboard/pull/6714) [`15463b9`](https://github.com/saleor/saleor-dashboard/commit/15463b9973fc242af8c8d9dee702745086b27867) Thanks [@mirekm](https://github.com/mirekm)! - Attributes list for model and product classes can optionally be grouped by type, with tabs, bulk unassign from a single type, and filters that stay above the tab strip. Attribute detail pages show a compact Usage summary of which types include the attribute.

- [#6709](https://github.com/saleor/saleor-dashboard/pull/6709) [`761e4b9`](https://github.com/saleor/saleor-dashboard/commit/761e4b925030d780e267a92e500ae164be6368c7) Thanks [@mirekm](https://github.com/mirekm)! - - Create attributes directly on product and model type pages. Open the menu next to Assign attribute, choose Create attribute, and the new attribute is added to that type automatically — no need to leave the page or set up the link separately.
  - Standardized dialog layouts across the dashboard. Forms, pickers, and confirmations now share consistent headers, content spacing, scrolling, and action buttons — replacing one-off layouts that varied by section.

- [#6721](https://github.com/saleor/saleor-dashboard/pull/6721) [`bde648b`](https://github.com/saleor/saleor-dashboard/commit/bde648bc3229ac2b6943e94d0a7f98c6b0502c0f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - On the order details page, fulfillments with no lines no longer show an empty table with just column headers. The fulfillment card is now rendered without the empty product grid.

- [#6731](https://github.com/saleor/saleor-dashboard/pull/6731) [`a695985`](https://github.com/saleor/saleor-dashboard/commit/a695985dfa32a388cc80e5b33e44bf15e18ae8de) Thanks [@mirekm](https://github.com/mirekm)! - _Timeline_ now matches line matrix for day-to-day work: order-level refund callout, _Fulfill_ and _Return_ in the items section header, per-line row actions, and return/replace reasons on unfulfilled lines when present. _Return_ and _Fulfill_ on a timeline row apply only within that shipment's context — not on already returned, refunded, or replaced fulfillments.

  Reorganized the order details cog menu: extension actions and GraphiQL (with icons) first, _Cancel order_ last as the destructive action. _Return / Replace order_ is in the items section header only.

  Draft orders: deleting a draft no longer shows Internal Server Error notification. The _Select a channel_ confirm button in _Create order_ shows a loading state while the draft is created.

- [#6726](https://github.com/saleor/saleor-dashboard/pull/6726) [`fe2c0ef`](https://github.com/saleor/saleor-dashboard/commit/fe2c0ef4a78281a4fca77a920465fa039a251777) Thanks [@mirekm](https://github.com/mirekm)! - Fixed order fulfillment crashing when fulfilling a single line from a multi-line order. The fulfill page now uses consistent quantity and warehouse controls, disables warehouse selection for zero-quantity lines, pre-selects a warehouse from stock when no allocation exists, and truncates long variant details with a tooltip.

- [#6713](https://github.com/saleor/saleor-dashboard/pull/6713) [`5acf47e`](https://github.com/saleor/saleor-dashboard/commit/5acf47eb27a71f67b24444f026a3cb85c5098ace) Thanks [@mirekm](https://github.com/mirekm)! - Fixed product create and update requiring a second save after assigning a category when publishing to channels. Assigning a category and saving now succeeds on the first try.

- [#6727](https://github.com/saleor/saleor-dashboard/pull/6727) [`f2625e2`](https://github.com/saleor/saleor-dashboard/commit/f2625e238c0b92c607880707bc7f75d606436e0e) Thanks [@mirekm](https://github.com/mirekm)! - Align the add/edit reason modal with dashboard modal patterns: helper text in the header subtitle, inset body layout, and Back button for dismiss.

- [#6733](https://github.com/saleor/saleor-dashboard/pull/6733) [`b5e262e`](https://github.com/saleor/saleor-dashboard/commit/b5e262ef4713059b273a5103d1ba5e63ea072b67) Thanks [@mirekm](https://github.com/mirekm)! - Added expandable rows to the Category list with lazy loading of subcategories and improved nested selection logic.

- [#6705](https://github.com/saleor/saleor-dashboard/pull/6705) [`8300fe8`](https://github.com/saleor/saleor-dashboard/commit/8300fe8669de1d7fc89fac97086809553b8bc2d5) Thanks [@mirekm](https://github.com/mirekm)! - Swatch variant attributes now appear in the product variants grid with color previews, so merchants can edit color-style variant values alongside other variant columns.

- [#6725](https://github.com/saleor/saleor-dashboard/pull/6725) [`c272fc4`](https://github.com/saleor/saleor-dashboard/commit/c272fc4d66c10bea3446ba44b86af881bbb24eac) Thanks [@mirekm](https://github.com/mirekm)! - Product type and model type detail pages now match the refreshed layout used elsewhere in the dashboard: metadata is edited from a header button, attributes sit in the main column, and type settings (name, shipping, taxes, etc.) move to the sidebar.

## 3.23.14

### Patch Changes

- [#6703](https://github.com/saleor/saleor-dashboard/pull/6703) [`f26158a`](https://github.com/saleor/saleor-dashboard/commit/f26158a7e1a404f3b21e447c192353a44fc456a3) Thanks [@mirekm](https://github.com/mirekm)! - Customer profiles now show channel-scoped order statistics: total orders, recent net sales, and average order value. Net sales use product revenue after discounts and exclude shipping and tax; hover the amount for shipping and refund details from the same orders. The recent orders table shows net and gross amounts per order, with a hint explaining how net relates to the overview figures.

- [#6716](https://github.com/saleor/saleor-dashboard/pull/6716) [`ce87ab7`](https://github.com/saleor/saleor-dashboard/commit/ce87ab711dfa71f5ab8cc7f1350cb856d8eecfc1) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed the "Used by" column from the gift cards list and the "Used by" field from the gift card details page. These relied on the `GiftCard.usedBy` / `usedByEmail` API fields, which have been deprecated and no longer behave as intended since Saleor 3.14 — `usedBy` became mutable and points to the last usage rather than a reliable single user, so the displayed value was misleading. Filtering gift cards by the customer who used them is unaffected.

- [#6700](https://github.com/saleor/saleor-dashboard/pull/6700) [`260b3ab`](https://github.com/saleor/saleor-dashboard/commit/260b3ab37891d59443717d3b2306b0e848e6d893) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed a flash on the homepage where an empty "Welcome" screen briefly appeared before the app extension tabs and widgets loaded on every page refresh. The homepage now caches the last-known extensions locally and renders their tabs immediately on load while refreshing in the background. On the very first load (before anything is cached) the page stays blank until extensions resolve, instead of flashing the "Welcome" message.

- [#6708](https://github.com/saleor/saleor-dashboard/pull/6708) [`b216b81`](https://github.com/saleor/saleor-dashboard/commit/b216b814a291a263fc846cfbf4d4b7c80021e829) Thanks [@mirekm](https://github.com/mirekm)! - Moved Model Types and Product Types to the bottom of their sidebar sections, separated by a dashed line from daily-use items. Both open the same settings views as Configuration, with a small settings icon and lighter label styling.

- [#6704](https://github.com/saleor/saleor-dashboard/pull/6704) [`4036943`](https://github.com/saleor/saleor-dashboard/commit/40369430a5e3d7cb91d966b1de623919f631ca1b) Thanks [@mirekm](https://github.com/mirekm)! - Added a **Net** column to the orders list showing post-discount product value (excluding tax and shipping), placed before the existing **Total** column. The Net column is shown by default for new layouts and can be enabled from the column picker for customized views.

- [#6712](https://github.com/saleor/saleor-dashboard/pull/6712) [`5b4f22d`](https://github.com/saleor/saleor-dashboard/commit/5b4f22db145c9e0b7d16ffa4345bc87804ce7097) Thanks [@mirekm](https://github.com/mirekm)! - Fixed saving a webhook from the create view incorrectly showing the "Leave without saving changes?" dialog instead of navigating to the new webhook.

## 3.23.13

### Patch Changes

- [#6677](https://github.com/saleor/saleor-dashboard/pull/6677) [`5e69e80`](https://github.com/saleor/saleor-dashboard/commit/5e69e808916da6a9186d5579e522546937409fdb) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added shop announcements to the Dashboard. Announcements configured on your Saleor instance are now shown at the top of every page, grouped by severity (critical, warning and informational) with the most important ones first.

- [#6675](https://github.com/saleor/saleor-dashboard/pull/6675) [`7a5ed0b`](https://github.com/saleor/saleor-dashboard/commit/7a5ed0be45c71b2b72f6eea70f394a499c2ca8a2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - On the order page, a transaction's Capture and Cancel actions are now disabled while a previous capture or cancel request for that transaction is still being processed by the payment app. The button shows a spinner and an "in progress" label, and becomes available again once the action succeeds or fails. Previously you could trigger the same action multiple times before the first one resolved.

- [#6692](https://github.com/saleor/saleor-dashboard/pull/6692) [`9bb132d`](https://github.com/saleor/saleor-dashboard/commit/9bb132d91efa20981c852535db1c9ad68e1b6b67) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed scheduling future publication of CMS pages (models). Previously, setting an availability date on a page sent `isPublished: false` to the API, so the page stayed hidden from storefront visitors even after the scheduled date passed. Now setting a publication date sends `isPublished: true` together with the date, so the page automatically becomes visible once the scheduled time is reached. Pages waiting for a future publication date are now also correctly shown as "Hidden" with the scheduled date in the visibility card.

- [#6693](https://github.com/saleor/saleor-dashboard/pull/6693) [`26b080c`](https://github.com/saleor/saleor-dashboard/commit/26b080c518f67af90a29a0f5aee1c6e9abf63fc0) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added an "Open in GraphiQL" action to the kebab menu on more entity detail pages — categories, collections, customers, vouchers, promotions, gift cards, models, model types and menus. Selecting it opens the Dev Mode panel pre-filled with a starter query and the record's ID, matching the existing behaviour on order and product pages.

- [#6675](https://github.com/saleor/saleor-dashboard/pull/6675) [`7a5ed0b`](https://github.com/saleor/saleor-dashboard/commit/7a5ed0be45c71b2b72f6eea70f394a499c2ca8a2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Order details now updates automatically while an async transaction action (charge, refund or cancel requested through a payment app) is being processed. Previously you had to refresh the page to see whether the action succeeded or failed. A spinner next to the Transactions header indicates that an action is still in progress, and the amounts and events update on their own once the payment app responds.

## 3.23.12

### Patch Changes

- [#6672](https://github.com/saleor/saleor-dashboard/pull/6672) [`7f63506`](https://github.com/saleor/saleor-dashboard/commit/7f63506448a76907a31e0d92738a1534887f2993) Thanks [@mirekm](https://github.com/mirekm)! - Improve channels and shipping zones UX: clickable shipping zone links on channel details, redesigned countries sections, reworked shipping method page with inline channel pricing, and fixes for save/dirty-state, removing a channel while `channelId` is in the URL, and translation issues.

- [#6658](https://github.com/saleor/saleor-dashboard/pull/6658) [`0cfae4c`](https://github.com/saleor/saleor-dashboard/commit/0cfae4c9759c7a9eb03d097a902ddd3eda58946a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - The dashboard now opens on the Home page with widgets by default. Visiting the root URL (`/`) redirects to `/home` instead of showing the welcome page.

## 3.23.11

### Patch Changes

- [#6644](https://github.com/saleor/saleor-dashboard/pull/6644) [`3550b36`](https://github.com/saleor/saleor-dashboard/commit/3550b3626933baaf7d522cf2bbdc1223b572f6a2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Refund and return reasons can now be captured as structured data alongside free text.
  - Granted refunds now support a reason and a structured reason reference both for the whole refund and per refunded line.
  - Returns now support a reason and a structured reason reference both for the whole return and per returned line.
  - A new combined **Refunds & returns settings** screen (Configuration → Refunds & returns settings) lets you choose the Model Type whose Models are offered as refund reasons and as return reasons. When a type is configured, a structured reason picker appears in the refund and return flows; when none is configured, only free-text reasons are used.
  - Saved reasons are now shown on fulfillment cards (overall and per line) and next to granted refunds in the order's refund table.
  - When granting a refund automatically while returning items (the "Grant refund for returned items" option), you can now provide a reason note and a structured reason for that granted refund. The picker uses the refund reason type configured in Refunds & returns settings, and is hidden when none is set.

## 3.23.10

### Patch Changes

- [#6659](https://github.com/saleor/saleor-dashboard/pull/6659) [`a2b5196`](https://github.com/saleor/saleor-dashboard/commit/a2b51965a7a9e479a99f6e545c6c892e745d2e21) Thanks [@mirekm](https://github.com/mirekm)! - **Attribute detail page – Save fixes**
  - Saving an attribute no longer leaves the form in a "dirty" state, so the "you have unsaved changes" warning is no longer shown after a successful save.
  - The Save button now disables immediately on the first click, preventing accidental double submits.
  - The Save button keeps its primary appearance while saving and while showing the success checkmark (no more switching to the disabled/grey look on hover), and can no longer be clicked again until it returns to its idle state.

- [#6645](https://github.com/saleor/saleor-dashboard/pull/6645) [`30a7ddf`](https://github.com/saleor/saleor-dashboard/commit/30a7ddfcafef53226effa8ff7c8518fe58a02b45) Thanks [@mirekm](https://github.com/mirekm)! - **Attributes list**
  - New **Input type** and **Attribute class** columns with icons
  - Built-in filter presets for product and model attributes
  - Column order and widths are saved between visits

  **Attribute detail page**
  - Attribute class shown beside the title, with a link to the filtered list
  - Metadata edited from a header button and dialog
  - Clearer properties sidebar layout
  - Numeric attributes: working "Select unit" checkbox with helper text; ruler icon and unit name in tooltips when a unit is set

  **Configuration**
  - Separate **Product Settings** and **Model Settings** sections, each with its own attributes entry

  **Across the dashboard**
  - Input type icons in attribute pickers, assignment dialogs, product and model forms, and filters
  - Attribute rows show input type in a tooltip (and unit for numeric attributes)

- [#6664](https://github.com/saleor/saleor-dashboard/pull/6664) [`6747d7c`](https://github.com/saleor/saleor-dashboard/commit/6747d7c2a998fa12c1087ce2c58905b42008fb8f) Thanks [@mirekm](https://github.com/mirekm)! - Compact app widget chrome on detail pages and the home dashboard. Widget headers now show a single line with the app logo and extension name (instead of stacking the app name and extension label), and the header links to the app page. App name is available via tooltip on hover.

- [#6656](https://github.com/saleor/saleor-dashboard/pull/6656) [`28e8ba7`](https://github.com/saleor/saleor-dashboard/commit/28e8ba71d084decc60cd2f90bd92f1f320b5b196) Thanks [@mirekm](https://github.com/mirekm)! - Model type tabs can group related types by splitting names at configurable separators. The settings popover accepts a comma-separated list (default: `—`, `:`, and `-`), matches the leftmost separator, and ignores letter case when bucketing prefixes.

- [#6660](https://github.com/saleor/saleor-dashboard/pull/6660) [`345ca0c`](https://github.com/saleor/saleor-dashboard/commit/345ca0cee90769c40102c9f7e945196ff5500508) Thanks [@mirekm](https://github.com/mirekm)! - **Fix spurious "Leave without saving changes?" prompt when assigning reference attribute values**

  Assigning a value to a reference attribute (e.g. choosing a Collection, Category, Product or Model) on a detail page with unsaved changes no longer triggers the "Leave without saving changes?" exit prompt. Opening and closing URL-driven dialogs (such as the "Assign Collection" modal) is now correctly treated as part of editing the form rather than navigating away from it, so the modal closes cleanly and your changes stay ready to save. This also fixes the same prompt appearing for other URL-driven modals (metadata, remove confirmations, etc.) across Models, Products, Orders and similar detail pages.

## 3.23.9

### Patch Changes

- [#6637](https://github.com/saleor/saleor-dashboard/pull/6637) [`64211cc`](https://github.com/saleor/saleor-dashboard/commit/64211cc38d4cd1ec8dc6979b86c68bfc6dcfad05) Thanks [@NyanKiyoshi](https://github.com/NyanKiyoshi)! - Added `Referrer-Policy: origin-when-cross-origin` header to the
  NGINX config bundled inside the container image.

- [#6642](https://github.com/saleor/saleor-dashboard/pull/6642) [`b77ac26`](https://github.com/saleor/saleor-dashboard/commit/b77ac26c32323ffbc64a6bb356b1efb1e4057b5b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed an issue where the Return/Replace flow excluded order lines from the granted refund when their fulfillment was waiting for approval. Previously, only shipping costs were sent to the payment provider in such cases - now the refund correctly includes both the returned items and shipping.

- [#6636](https://github.com/saleor/saleor-dashboard/pull/6636) [`9452013`](https://github.com/saleor/saleor-dashboard/commit/945201346cba8ea1aff6f3ce48016422dc8310ae) Thanks [@mirekm](https://github.com/mirekm)! - Models list tabs now auto-group similar model types that share a name prefix:
  - **Grouped tabs** — types like "Storefront — Cart" and "Storefront — Checkout" appear under a single "Storefront" tab.
  - **Subtype picker** — use the dropdown on a grouped tab to switch between "All" and individual subtypes.
  - **Configurable grouping** — adjust the name separator or turn grouping on/off from the settings control next to the tabs.

- [#6631](https://github.com/saleor/saleor-dashboard/pull/6631) [`318c323`](https://github.com/saleor/saleor-dashboard/commit/318c32398f1fb90c66ed7b49ce7104843afd6b1d) Thanks [@mirekm](https://github.com/mirekm)! - Model detail pages now align with other detail views:
  - **Metadata** — edit public and private metadata from a header button instead of an inline section on saved models.
  - **Model type** — the model type appears in the header beside the title, with a link to browse other models of that type.
  - **Slug validation** — duplicate slug errors show once in the SEO section with a clearer message instead of also triggering a toast.

- [#6635](https://github.com/saleor/saleor-dashboard/pull/6635) [`abcfbde`](https://github.com/saleor/saleor-dashboard/commit/abcfbdee6a2708d9903fe5399b41b55d949d322b) Thanks [@mirekm](https://github.com/mirekm)! - Updated sidebar navigation icons for a more consistent look and weight across menu items and shortcuts.

- [#6646](https://github.com/saleor/saleor-dashboard/pull/6646) [`6f10050`](https://github.com/saleor/saleor-dashboard/commit/6f100505d53e948e3cd37ed52e767bfb53179d33) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Show product thumbnail on Order events, when lines are included

- [#6647](https://github.com/saleor/saleor-dashboard/pull/6647) [`231a298`](https://github.com/saleor/saleor-dashboard/commit/231a29846056344f90bb684a7d73b0c0eee0ca33) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Dashboard now responds to the `refreshEntity` app-bridge action. Apps embedded as widgets or popups on an entity detail page (orders, draft orders, products, gift cards, customers, collections, vouchers, categories, promotions, models, model types and menus) can request the host page to silently refetch its entity in the background, without a full page reload. The action is a fire-and-forget acknowledgement and refreshes whichever entity the page hosting the app is currently showing.

- [#6634](https://github.com/saleor/saleor-dashboard/pull/6634) [`dfe0c76`](https://github.com/saleor/saleor-dashboard/commit/dfe0c762b2faf1fbb78f032f1bc00088cbc160fd) Thanks [@mirekm](https://github.com/mirekm)! - Translation detail pages now make it easier to work through a language:
  - **Progress** — see how many fields are translated and what is still missing.
  - **Bulk edit** — turn on bulk edit to update several fields at once and save them together.
  - **Clearer layout** — fields are grouped into sections so names, descriptions, SEO, and attributes are easier to scan.

## 3.23.8

### Patch Changes

- [#6615](https://github.com/saleor/saleor-dashboard/pull/6615) [`cae12c7`](https://github.com/saleor/saleor-dashboard/commit/cae12c75dc5c49e571de6d2d73f0dde6bda46366) Thanks [@mirekm](https://github.com/mirekm)! - Fixed unconfirmed order details so confirming an order updates the page immediately instead of requiring a manual reload. Removed the unused save bar from confirmed order details, including the empty footer slot.

- [#6597](https://github.com/saleor/saleor-dashboard/pull/6597) [`428224e`](https://github.com/saleor/saleor-dashboard/commit/428224ea0d51b997ed074ad00cc09f93c1f0a4f0) Thanks [@mirekm](https://github.com/mirekm)! - Draft orders now open at `/orders/drafts/{id}` so the Drafts sidebar item stays highlighted. Older `/orders/{id}` links to drafts still work and update the address bar automatically.

- [#6613](https://github.com/saleor/saleor-dashboard/pull/6613) [`0693243`](https://github.com/saleor/saleor-dashboard/commit/069324333a77e9befdfc0c86c9abd62e87bf2d21) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Rich-text description editors now support tables. A new "Table" block is available in the editor toolbar across all rich-text fields (product, category, collection and page descriptions, discount and shipping rate descriptions, rich-text attribute values, and translations). Tables support a toggleable heading row, adding and removing rows and columns, and inline formatting (bold, italic, link, strikethrough) inside cells.

- [#6599](https://github.com/saleor/saleor-dashboard/pull/6599) [`2e9704f`](https://github.com/saleor/saleor-dashboard/commit/2e9704f1d2b2ea3bddf685091e04f7fe97b10e4d) Thanks [@mirekm](https://github.com/mirekm)! - Detail-page app widgets in the sidebar no longer sit in a fixed-height box. Apps report content height via the `widgetResize` App Bridge action (`actions.WidgetResize` in `@saleor/app-sdk` ≥ 1.9.0); the Dashboard resizes the iframe and responds with `ok`. GET widgets use `useAppActions`; POST widgets handle the same action in `useWidgetIframeAutoHeight`. App developers can adopt `useWidgetAutoResize` / `reportWidgetHeightFromElement` ([saleor/app-sdk#507](https://github.com/saleor/app-sdk/pull/507)). Apps that have not adopted this yet keep the previous default height.

  Bumps `@saleor/app-sdk` to `1.9.0`.

## 3.23.7

### Patch Changes

- [#6604](https://github.com/saleor/saleor-dashboard/pull/6604) [`3f7e21d`](https://github.com/saleor/saleor-dashboard/commit/3f7e21db9af16ec2e3acc2ca1d3510d9f3f128d1) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added a deprecation banner in the sidebar that warns when the connected Saleor instance runs a deprecated version. When the connected version is the same or older than the configured `DEPRECATED_SALEOR_VERSION` (compared on major and minor), a banner appears below the Saleor logo informing users that the instance will be automatically upgraded on the date set in `DEPRECATED_SALEOR_VERSION_TIMESTAMP`. The banner is shown only when both environment variables are set and valid.

- [#6614](https://github.com/saleor/saleor-dashboard/pull/6614) [`6f3d073`](https://github.com/saleor/saleor-dashboard/commit/6f3d073320124b2f15e7bc7ee9b29964ca55d19c) Thanks [@mirekm](https://github.com/mirekm)! - Fixed the rich text editor (e.g. product description) duplicating its content on load and then becoming empty and non-editable. This happened in development due to the editor being initialized twice; it now mounts a single editor instance.

- [#6568](https://github.com/saleor/saleor-dashboard/pull/6568) [`2ae78ff`](https://github.com/saleor/saleor-dashboard/commit/2ae78ff3b0e21bd3e67de9a2d96366c01a1fa23c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Models list now organizes content by model type using horizontal tabs. The previous filter UI and filter presets on this page were removed — the active tab is the type filter. Each tab shows a count badge (e.g. "5" or "20+" when more than one page is available).

- [#6608](https://github.com/saleor/saleor-dashboard/pull/6608) [`a927321`](https://github.com/saleor/saleor-dashboard/commit/a927321de8e4196ffd31886a7bd4990c374812f6) Thanks [@mirekm](https://github.com/mirekm)! - Product media edit page improvements: breadcrumb title with product name and media type, viewport-sized preview for images and embedded videos, and per-media metadata from a header button (same dialog pattern as product and variant). Metadata dialogs and other buttons using the shared save loader now show the Saleor throbber instead of a generic spinner.

- [#6608](https://github.com/saleor/saleor-dashboard/pull/6608) [`a927321`](https://github.com/saleor/saleor-dashboard/commit/a927321de8e4196ffd31886a7bd4990c374812f6) Thanks [@mirekm](https://github.com/mirekm)! - Improved product image gallery on the product details page:
  - Minimal drag-and-drop upload area when the gallery is empty, with a clear overlay when adding images to an existing gallery
  - Gallery order updates immediately after reordering images; a success notification confirms when the new order is saved
  - Success notification when images finish uploading
  - Confirmation step before deleting gallery media, with the removed image disappearing from the gallery right away

- [#6596](https://github.com/saleor/saleor-dashboard/pull/6596) [`8de98be`](https://github.com/saleor/saleor-dashboard/commit/8de98be8a6845128935b8c0a7711842e4e75a26a) Thanks [@mirekm](https://github.com/mirekm)! - Product, variant, and draft order detail pages now manage metadata from a header button that opens a dedicated dialog, matching customer and order details. Header action buttons on entity detail pages also use consistent spacing, with hints on the new metadata buttons.

- [#6595](https://github.com/saleor/saleor-dashboard/pull/6595) [`aff6526`](https://github.com/saleor/saleor-dashboard/commit/aff652625d1de13330be70a3291713087505067e) Thanks [@mirekm](https://github.com/mirekm)! - Product type now appears in the product page header, next to the product name. Click the type to open your catalog filtered to products of that type, or use More actions → Product type settings to edit the type itself. The type is no longer repeated in the organization panel on the right.

- [#6584](https://github.com/saleor/saleor-dashboard/pull/6584) [`d3e3f58`](https://github.com/saleor/saleor-dashboard/commit/d3e3f58de1f7a8c0959073239585ad6e2be7474e) Thanks [@mirekm](https://github.com/mirekm)! - Order details now show clearer, merchant-friendly dates in the header. Instead of an unlabeled timestamp, merchants will see labels like “Placed today at 10:30 AM” or “Created Jan 15 at 10:30 AM” for draft orders, with the exact timezone-aware timestamp available on hover.

- [#6598](https://github.com/saleor/saleor-dashboard/pull/6598) [`4469500`](https://github.com/saleor/saleor-dashboard/commit/446950052f240916bb492ba73b828d12a6b2ef4c) Thanks [@mirekm](https://github.com/mirekm)! - Drop product sidebar spacing between Taxes and app app widgets

## 3.23.6

### Patch Changes

- [#6579](https://github.com/saleor/saleor-dashboard/pull/6579) [`891afe0`](https://github.com/saleor/saleor-dashboard/commit/891afe0b4b015ff9ac67c6d9e7392caa8736d9ee) Thanks [@mirekm](https://github.com/mirekm)! - Redesign of customer details. Adds an Overview card at the top of the customer detail page showing Total orders (with the most recent order's date), Last login, and per-currency Recent orders total + Avg order value cards.

  The Recent orders total / Avg order value cards are aggregated over the customer's last 10 orders, broken down by currency — so a customer with orders in USD and EUR sees one card pair per currency rather than having the metric hidden.

- [#6583](https://github.com/saleor/saleor-dashboard/pull/6583) [`70bded2`](https://github.com/saleor/saleor-dashboard/commit/70bded2e9d149c2392347b9e70870c622304856b) Thanks [@mirekm](https://github.com/mirekm)! - Orders: the sales channel now appears next to the order date in the page header instead of a separate sidebar card. Click the channel name to see all orders for that channel.

- [#6587](https://github.com/saleor/saleor-dashboard/pull/6587) [`70c253a`](https://github.com/saleor/saleor-dashboard/commit/70c253adf5c786152868a5814dc00f3aaf7e6d27) Thanks [@mirekm](https://github.com/mirekm)! - Open the Customers section to read-only viewers with `MANAGE_ORDERS` or `MANAGE_STAFF`, matching the API's `Query.user` permission set (`MANAGE_USERS | MANAGE_ORDERS | MANAGE_STAFF`). Read-only viewers see customer details, addresses, and order history but have no editing affordances: the savebar swaps to a "Read-only" label, and the create button, bulk delete, address actions, account actions menu (activate/deactivate/delete), and metadata editor are hidden. The "View profile" link in Order details now follows the same broader gate. All write paths still require `MANAGE_USERS`, mirroring the server-side mutation permissions.

- [#6576](https://github.com/saleor/saleor-dashboard/pull/6576) [`821188c`](https://github.com/saleor/saleor-dashboard/commit/821188c47d1c761a05dee9011e38e1a04d727c5d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Refactored TransactionEvents component. Made Typescript strict and removed legacy MaterialUI. Added storybook. No functional changes, slight visual changes may happen.

- [#6585](https://github.com/saleor/saleor-dashboard/pull/6585) [`60e81cc`](https://github.com/saleor/saleor-dashboard/commit/60e81cc0dc5fd41d0c5dc9dbd91396f28cad803d) Thanks [@mirekm](https://github.com/mirekm)! - Staff members who have placed orders are now marked on the staff list and their staff profile links directly to the matching customer profile.

- [#6564](https://github.com/saleor/saleor-dashboard/pull/6564) [`5579eeb`](https://github.com/saleor/saleor-dashboard/commit/5579eebb310a9dfc7213b15ce15651a94e643081) Thanks [@mirekm](https://github.com/mirekm)! - Adds a read-only price breakdown for order lines on confirmed orders. Click a discounted unit price or line total to see how it was calculated — promotions, vouchers, and manual or order-wide discounts. Voucher rows deep-link to the voucher detail page.

- [#6587](https://github.com/saleor/saleor-dashboard/pull/6587) [`70c253a`](https://github.com/saleor/saleor-dashboard/commit/70c253adf5c786152868a5814dc00f3aaf7e6d27) Thanks [@mirekm](https://github.com/mirekm)! - Order details now show clearer, merchant-friendly dates in the header. Instead of an unlabeled timestamp, merchants will see labels like “Placed today at 10:30 AM” or “Created Jan 15 at 10:30 AM” for draft orders, with the exact timezone-aware timestamp available on hover.

- [#6574](https://github.com/saleor/saleor-dashboard/pull/6574) [`9681b59`](https://github.com/saleor/saleor-dashboard/commit/9681b59e56a758baf3e73c235854266783c1976d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Update dependencies to address known security advisories. The dependency bump removes 12 CVEs that were reported by `pnpm audit` on latest `main` branch:
  - `lodash` — Code Injection via `_.template` ([GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc))
  - `lodash` — Prototype Pollution via array ([GHSA-f23m-r3pf-42rh](https://github.com/advisories/GHSA-f23m-r3pf-42rh))
  - `vite` — `server.fs.deny` bypassed with queries ([GHSA-v2wj-q39q-566r](https://github.com/advisories/GHSA-v2wj-q39q-566r))
  - `vite` — Arbitrary File Read via Vite Dev Server ([GHSA-p9ff-h696-f583](https://github.com/advisories/GHSA-p9ff-h696-f583))
  - `vite` — Path Traversal in Optimized Deps ([GHSA-4w7w-66w2-5vf9](https://github.com/advisories/GHSA-4w7w-66w2-5vf9))
  - `protobufjs` — Code injection through bytes field ([GHSA-66ff-xgx4-vchm](https://github.com/advisories/GHSA-66ff-xgx4-vchm))
  - `protobufjs` — Code generation gadget after prototype ([GHSA-75px-5xx7-5xc7](https://github.com/advisories/GHSA-75px-5xx7-5xc7))
  - `protobufjs` — Process-wide denial of service ([GHSA-jvwf-75h9-cwgg](https://github.com/advisories/GHSA-jvwf-75h9-cwgg))
  - `protobufjs` — Denial of service through unbounded input ([GHSA-685m-2w69-288q](https://github.com/advisories/GHSA-685m-2w69-288q))
  - `protobufjs` — Denial of service from crafted field ([GHSA-2pr8-phx7-x9h3](https://github.com/advisories/GHSA-2pr8-phx7-x9h3))
  - `protobufjs` — Prototype injection in generated message ([GHSA-fx83-v9x8-x52w](https://github.com/advisories/GHSA-fx83-v9x8-x52w))
  - `@protobufjs/utf8` / `protobufjs` — Overlong UTF-8 decoding ([GHSA-q6x5-8v7m-xcrf](https://github.com/advisories/GHSA-q6x5-8v7m-xcrf))

- [#6548](https://github.com/saleor/saleor-dashboard/pull/6548) [`94487d7`](https://github.com/saleor/saleor-dashboard/commit/94487d7b73e7e8e9323155603ce0b2017071919b) Thanks [@mirekm](https://github.com/mirekm)! - Variant page: align channel-availability and stock copy with the Saleor 3.23 stock-availability modes.
  - The "Availability" card subtitle on the variant detail page now reads "Listed in N of M channels", so it isn't misread as a statement about whether customers can buy the variant. It counts channel listings, not stock availability.
  - The inventory section now shows a short footnote beneath the per-warehouse stock table explaining how the active stock-availability mode (legacy shipping-zone filtering vs. the new direct warehouse-channel link) determines whether a customer in a given channel actually sees this stock.

- [#6582](https://github.com/saleor/saleor-dashboard/pull/6582) [`345fe75`](https://github.com/saleor/saleor-dashboard/commit/345fe7556b60b0eaff1c2470c73edabbb790f4cb) Thanks [@mirekm](https://github.com/mirekm)! - Card and section headers across the dashboard now share a single, consistent typography style — eliminating the subtle weight/size differences that varied between pages like Orders, Products, and Variants.

## 3.23.5

### Patch Changes

- [#6542](https://github.com/saleor/saleor-dashboard/pull/6542) [`d4808cc`](https://github.com/saleor/saleor-dashboard/commit/d4808cc130c7a5d132e23a04c656fae222a38129) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Dashboard now validates the manifest and prevents `MANAGE_APPS` from being granted for apps (both app creation and installation from a manifest)

- [#6565](https://github.com/saleor/saleor-dashboard/pull/6565) [`845a104`](https://github.com/saleor/saleor-dashboard/commit/845a10414c17b84c35c69d5c7808587cc0031b03) Thanks [@MD-Mushfiqur123](https://github.com/MD-Mushfiqur123)! - Fixed `appBridge` redirects to treat different ports on the same domain as different origins (for example `localhost:3000` vs `localhost:8000`).

- [#6552](https://github.com/saleor/saleor-dashboard/pull/6552) [`d0f499c`](https://github.com/saleor/saleor-dashboard/commit/d0f499c017ab4feb65964681de5b6c94d25bc96f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed crashes and blank screens when third-party apps are installed without an `appUrl`. Apps that contribute only background functionality (webhooks) or extensions now show a manage screen with a clear "no configuration screen" notice instead of failing.

- [#6559](https://github.com/saleor/saleor-dashboard/pull/6559) [`69e04cb`](https://github.com/saleor/saleor-dashboard/commit/69e04cb5780bf768294182ca7721efbd0b433cdc) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed Rich Text Editor in dark mode - now tex selection and toolbar is readable

- [#6567](https://github.com/saleor/saleor-dashboard/pull/6567) [`d477db8`](https://github.com/saleor/saleor-dashboard/commit/d477db802c323e443f317ed826e1ad18b0a2d3fe) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Rewrite NewPasswordPage to new MacawUI and modern form solution.

## 3.23.4

### Patch Changes

- [#6549](https://github.com/saleor/saleor-dashboard/pull/6549) [`53474a0`](https://github.com/saleor/saleor-dashboard/commit/53474a00566363d6164023201a70fb32aa2f7b19) Thanks [@mirekm](https://github.com/mirekm)! - Webhook event picker: warn admins about Saleor 3.23 channel-scoped stock events.

  The four `PRODUCT_VARIANT_BACK_IN_STOCK_*` / `PRODUCT_VARIANT_OUT_OF_STOCK_*` events introduced in Saleor 3.23 fire only when the shop has the legacy shipping-zone stock-availability setting disabled. They were already exposed in the picker (auto-derived from the schema), but admins on shops still in legacy mode could subscribe with no visual cue and silently never receive deliveries. Each of those four events now shows an advisory "Direct stock mode only" badge with a tooltip linking to the site-settings page where the flag is configured. Adds a regression test pinning the four events to the `PRODUCT_VARIANT` group, and a comment in `ExcludedDocumentKeys` documenting that the dry-run feature already covers them transitively via prefix matching.

- [#6546](https://github.com/saleor/saleor-dashboard/pull/6546) [`c305dd4`](https://github.com/saleor/saleor-dashboard/commit/c305dd4b93494312b2c60cfc26091ffda22a2153) Thanks [@mirekm](https://github.com/mirekm)! - ProductDoctor: Add mode-aware reassurance under public-API verification badge and tighten ambiguous diagnostic copy

- [#6557](https://github.com/saleor/saleor-dashboard/pull/6557) [`6589b54`](https://github.com/saleor/saleor-dashboard/commit/6589b54bc9a746d083da3185c9abe51ce0254122) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed deprecated @reach/auto-id dependency and replaced it with built-in React useId hook. This is purely technical change.

- [#6547](https://github.com/saleor/saleor-dashboard/pull/6547) [`764b4f9`](https://github.com/saleor/saleor-dashboard/commit/764b4f9f11ba2d87d82b6c35a97e9ebfc8bf68ce) Thanks [@mirekm](https://github.com/mirekm)! - ProductDoctor: Group channel issues by purchasability vs shipping to mirror Saleor 3.23 stock-availability semantics

- [#6545](https://github.com/saleor/saleor-dashboard/pull/6545) [`029f589`](https://github.com/saleor/saleor-dashboard/commit/029f589c0d10e3afd5e4879b862019e2868e3bad) Thanks [@mirekm](https://github.com/mirekm)! - ProductDoctor: Add support for new availability mode introduced in Saleor 3.23

## 3.23.3

### Patch Changes

- [#6536](https://github.com/saleor/saleor-dashboard/pull/6536) [`15eced3`](https://github.com/saleor/saleor-dashboard/commit/15eced3c88dd8aebfcf1dc5988b6c9a8dfae00f4) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Added a "Stock availability" toggle in Site Settings to control `useLegacyShippingZoneStockAvailability`.

- [#6490](https://github.com/saleor/saleor-dashboard/pull/6490) [`a963af0`](https://github.com/saleor/saleor-dashboard/commit/a963af04519a25bd8b0f53bc942622f139d6e24a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Set strict-typed Scalars: JSON and JSONString. Previously Codegen generated `any` types, making them insecure in the codebase. Now they are `unknown` and `string`. Now it's explicit that JSON must be narrowed (e.g. with Zod schema) and JSONString must be first parsed.

- [#6434](https://github.com/saleor/saleor-dashboard/pull/6434) [`71222e4`](https://github.com/saleor/saleor-dashboard/commit/71222e4cff7148b0ff8439a0af23b8cd123917fc) Thanks [@mirekm](https://github.com/mirekm)! - Order-level and order-line discount flows now share the same UX in Draft and Unconfirmed orders. Access Add/Edit order line discount now also from the order row menu.

## 3.23.2

### Patch Changes

- [#6522](https://github.com/saleor/saleor-dashboard/pull/6522) [`46384c3`](https://github.com/saleor/saleor-dashboard/commit/46384c3e2cc562a5132f3c841d4f958a34712a1e) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed filtering by attributes of type boolean

## 3.23.1

### Patch Changes

- [#6499](https://github.com/saleor/saleor-dashboard/pull/6499) [`b652a58`](https://github.com/saleor/saleor-dashboard/commit/b652a58b497b401d57dbd74f781ecc382cf81fcd) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Show a spinner instead of "no login method available" error message while the login page is loading authentication configuration.

- [#6504](https://github.com/saleor/saleor-dashboard/pull/6504) [`d0cb8ef`](https://github.com/saleor/saleor-dashboard/commit/d0cb8ef8afa25da3a79138394cb195467b3c1e02) Thanks [@mirekm](https://github.com/mirekm)! - Fix deleting saved, server-side Voucher codes

- [#6495](https://github.com/saleor/saleor-dashboard/pull/6495) [`cb8679d`](https://github.com/saleor/saleor-dashboard/commit/cb8679df28f82f2f8d2ae8f15ca2959781096ba2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed bug where arbitrary email couldn't be used to send giftcard to

- [#6453](https://github.com/saleor/saleor-dashboard/pull/6453) [`01c6fca`](https://github.com/saleor/saleor-dashboard/commit/01c6fca3a6c87824a65e45bb4ebb75bcc347a4ca) Thanks [@mirekm](https://github.com/mirekm)! - Clean up and update Promotions UI. Now rules are easier to understand with all the items that rule apply to clickable directly from the rule card, and improved Edit/Add rule modal.

- [#6513](https://github.com/saleor/saleor-dashboard/pull/6513) [`100df98`](https://github.com/saleor/saleor-dashboard/commit/100df98ffdfeed0687582d4d73336e658588b47f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated Gift Card customer attachment to show a separate button for entering a custom value instead of using a combobox.

## 3.23.0

### Minor Changes

- [#6496](https://github.com/saleor/saleor-dashboard/pull/6496) [`aa31922`](https://github.com/saleor/saleor-dashboard/commit/aa31922521279029eb9803918f7dbb40d7918280) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Version bump for the 3.23 release

### Patch Changes

- [#6483](https://github.com/saleor/saleor-dashboard/pull/6483) [`fadf41c`](https://github.com/saleor/saleor-dashboard/commit/fadf41c4f94b8532a4d1ab2cf947994ce64d6559) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Improved performance of initial GraphQL queries on page load. Now user, shop and channels are parallelized

- [#6485](https://github.com/saleor/saleor-dashboard/pull/6485) [`94e85a4`](https://github.com/saleor/saleor-dashboard/commit/94e85a4817ca90d846e3de9adc859b6944dce663) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Show apps' Problems even for disabled apps

- [#6481](https://github.com/saleor/saleor-dashboard/pull/6481) [`d0a4ebd`](https://github.com/saleor/saleor-dashboard/commit/d0a4ebdfaa46af3ebedd633201ee0ee8c9e93536) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Add tooltip for search inputs

- [#6487](https://github.com/saleor/saleor-dashboard/pull/6487) [`5fe6bd7`](https://github.com/saleor/saleor-dashboard/commit/5fe6bd709b282fea5402ab143d05e1e0fac4b7bc) Thanks [@NyanKiyoshi](https://github.com/NyanKiyoshi)! - Fixed a typo in channel deletion confirmation modal.

## 3.23.0-a.1

### Patch Changes

- [#6476](https://github.com/saleor/saleor-dashboard/pull/6476) [`465f952`](https://github.com/saleor/saleor-dashboard/commit/465f952416b1c331e76ade8484a9cc670a14acc1) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Fix displaying gift card payment method details in order view.

- [#6396](https://github.com/saleor/saleor-dashboard/pull/6396) [`6cbec4c`](https://github.com/saleor/saleor-dashboard/commit/6cbec4c91366804303808421a0d350159979116b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added support for displaying transactions' payment method details - for gift cards. Now both Saleor built-in gift cards and apps that reported gift card payment will have dedicated display in order view

- [#6451](https://github.com/saleor/saleor-dashboard/pull/6451) [`6775911`](https://github.com/saleor/saleor-dashboard/commit/677591175850e34f81bd881ccf645e32c8ef3a2a) Thanks [@mirekm](https://github.com/mirekm)! - Fix discount content display in the order timeline

- [#6475](https://github.com/saleor/saleor-dashboard/pull/6475) [`53aac0b`](https://github.com/saleor/saleor-dashboard/commit/53aac0b2a9178f46adfb22e1a413072c25eab3ab) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Tolerate checkoutSettings being undefined while the GraphQL query is still loading.

- [#6465](https://github.com/saleor/saleor-dashboard/pull/6465) [`5e4d040`](https://github.com/saleor/saleor-dashboard/commit/5e4d040ed94147afaae19469e4f50e7f4741260e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed re-ordering products causing 400 error

- [#6471](https://github.com/saleor/saleor-dashboard/pull/6471) [`7bf722f`](https://github.com/saleor/saleor-dashboard/commit/7bf722f63e4cbe17975b86a53d0554e0748a6f30) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed Ripples introduced in 3.22

## 3.23.0-a.0

TODO

## 3.22.36

### Patch Changes

- [#6406](https://github.com/saleor/saleor-dashboard/pull/6406) [`142b8cf`](https://github.com/saleor/saleor-dashboard/commit/142b8cfaa13d621b87849714289e548b9e666599) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Replaced a few instances of moment.js usage with native Intl API

- [#6409](https://github.com/saleor/saleor-dashboard/pull/6409) [`32d03dc`](https://github.com/saleor/saleor-dashboard/commit/32d03dce6e5655f73ca79b04b282c4d71fcd0977) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Gift cards filters now have option to filder by gift card code explicitly. Previously this was available only in search box, which uses `search` query, this however might not be available immediately after creating a gift card, due to indexing running in the background.

- [#6450](https://github.com/saleor/saleor-dashboard/pull/6450) [`3bfd607`](https://github.com/saleor/saleor-dashboard/commit/3bfd607d39edcd957ed5af68a528faf02d6dbe88) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Fixed missing Product Variant webhook events group in the webhook creation UI.

- [#6421](https://github.com/saleor/saleor-dashboard/pull/6421) [`e7890fc`](https://github.com/saleor/saleor-dashboard/commit/e7890fceb028e2500db45b2b7e6e2401a36e3d3a) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Added graceful fallback for product media images that fail to load, showing a placeholder icon and message instead of a broken image

- [#6438](https://github.com/saleor/saleor-dashboard/pull/6438) [`0e11960`](https://github.com/saleor/saleor-dashboard/commit/0e11960d577b7b55ec11d570f6c4549af094e742) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Bumped Node to v24 in Dockerfiles (Github Actions, Docker, Devcontainers)

- [#6405](https://github.com/saleor/saleor-dashboard/pull/6405) [`23a4ee7`](https://github.com/saleor/saleor-dashboard/commit/23a4ee721f51d11b0a886a6530d5b08abb92e08d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Pull @saleor/sdk dependency into Dashboard codebase, to restore control of external dependencies like Apollo

- [#6426](https://github.com/saleor/saleor-dashboard/pull/6426) [`d280080`](https://github.com/saleor/saleor-dashboard/commit/d280080c82832cd7451847fc0e5677f019f617d5) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Store Dashboard hostname as Sentry user, for better aggregation of errors. No PII leak (user is not attached to people, but service)

- [#6427](https://github.com/saleor/saleor-dashboard/pull/6427) [`80ba3cf`](https://github.com/saleor/saleor-dashboard/commit/80ba3cfaafcd0cd042c097e1e2a782ce0bd4fecd) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated Vite bundler to 7.3.1 (from 6.4.1). This is a dev/build-time dependency update; no user-facing changes are expected.

- [#6404](https://github.com/saleor/saleor-dashboard/pull/6404) [`659142b`](https://github.com/saleor/saleor-dashboard/commit/659142bd5fe708e6e7edd883c347320f5b510446) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Replace a few moment.js invocations with native browser APIs

- [#6414](https://github.com/saleor/saleor-dashboard/pull/6414) [`bbc0cb1`](https://github.com/saleor/saleor-dashboard/commit/bbc0cb1390198d22b18bf8d0c173757715d5a939) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated Jotai package to 2.18.1

- [#6432](https://github.com/saleor/saleor-dashboard/pull/6432) [`dc53906`](https://github.com/saleor/saleor-dashboard/commit/dc53906f60482d4641eff5f11e308e4d47213a75) Thanks [@mirekm](https://github.com/mirekm)! - Fix datagrid header selection color (regression)

- [#6447](https://github.com/saleor/saleor-dashboard/pull/6447) [`f5c2172`](https://github.com/saleor/saleor-dashboard/commit/f5c217210640473a86d02ffdcfb0ec501b194478) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed bug where extensions() query was executed multiple times

- [#6407](https://github.com/saleor/saleor-dashboard/pull/6407) [`65922df`](https://github.com/saleor/saleor-dashboard/commit/65922dfd77174e95d919a15e2701206072a09561) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Add password login mode setting to Site Settings, allowing administrators to control whether password-based authentication is enabled, restricted to customers only, or fully disabled. The Sign In page now respects this setting — when password login is disabled or restricted to customers only, the email/password form is hidden and only external authentication methods (e.g. SSO) are shown.

- [#6437](https://github.com/saleor/saleor-dashboard/pull/6437) [`e5a6dbd`](https://github.com/saleor/saleor-dashboard/commit/e5a6dbde53e9632f202e11af873cf376b3ac5008) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed dynamic fetching of categories (Combobox) in the Product Page (assign product to category)

- [#6419](https://github.com/saleor/saleor-dashboard/pull/6419) [`75b85d9`](https://github.com/saleor/saleor-dashboard/commit/75b85d90d6097164e3cde9698e3c537efc2928ff) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Support REFUNDED_IN_ORDER event in gift card history

## 3.22.35

### Patch Changes

- [#6408](https://github.com/saleor/saleor-dashboard/pull/6408) [`ae326e8`](https://github.com/saleor/saleor-dashboard/commit/ae326e82e4305e412ee6213c2c0121a09265e112) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed main e2e test suite failing due to using masking on shared job output

- [#6402](https://github.com/saleor/saleor-dashboard/pull/6402) [`75a5de8`](https://github.com/saleor/saleor-dashboard/commit/75a5de8e9a4428d0b60fa2d395405ec9bef404e1) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Update dependencies

- [#6399](https://github.com/saleor/saleor-dashboard/pull/6399) [`fbbafcb`](https://github.com/saleor/saleor-dashboard/commit/fbbafcb11eecec281098a81c6063bb2d6de20c07) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Replaced last remaining icons from MacawUI and replaced them with Lucide

- [#6391](https://github.com/saleor/saleor-dashboard/pull/6391) [`dced6da`](https://github.com/saleor/saleor-dashboard/commit/dced6da33662c850f60f8664d588793dabc1d9c5) Thanks [@lkostrowski](https://github.com/lkostrowski)! - When App Store is not configured (env variable not set), Dashboard will not longer crash. Instead it will load
  local catalog of apps and plugins to render them as a fallback

- [#6401](https://github.com/saleor/saleor-dashboard/pull/6401) [`41a3abb`](https://github.com/saleor/saleor-dashboard/commit/41a3abbfe75cd96b8ce79a03a76d1de78bab44fe) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added Vite aliases so bare `react` and `react-dom` imports resolve from the project's node_modules. This allows using local linking of other React-based packages (like app-sdk or MacawUI) which normally break due to two React versions being installed.

- [#6395](https://github.com/saleor/saleor-dashboard/pull/6395) [`664d662`](https://github.com/saleor/saleor-dashboard/commit/664d6624c52cae0fc536f0645e3e4d16454efa15) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Hide Webhooks plugin on the extensions list

- [#6408](https://github.com/saleor/saleor-dashboard/pull/6408) [`ae326e8`](https://github.com/saleor/saleor-dashboard/commit/ae326e82e4305e412ee6213c2c0121a09265e112) Thanks [@witoszekdev](https://github.com/witoszekdev)! - `run pw-e2e` label on PRs will now also trigger a deployment. Previously e2e test failed due to a missing deployment without clear error.

- [#6393](https://github.com/saleor/saleor-dashboard/pull/6393) [`f587cfb`](https://github.com/saleor/saleor-dashboard/commit/f587cfb4f2d0d0f0aef6418e9ad9bbec7a15dc90) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Refund reasons are now sorted by name within Select

- [#6392](https://github.com/saleor/saleor-dashboard/pull/6392) [`7d74846`](https://github.com/saleor/saleor-dashboard/commit/7d748462fde9a1cc435e334b1dffab971db983a0) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated MacawUI to 1.4.2

## 3.22.34

### Patch Changes

- [#6360](https://github.com/saleor/saleor-dashboard/pull/6360) [`8a3c66d`](https://github.com/saleor/saleor-dashboard/commit/8a3c66d2ec8b5e735b68d48d171048879647b0a3) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added filtering to "Assign Collection" modals based on collection query filter options (published status, metadata, channel), matching existing filters on the collection list page.

- [#6371](https://github.com/saleor/saleor-dashboard/pull/6371) [`ab46371`](https://github.com/saleor/saleor-dashboard/commit/ab463717010f780c74ef7472e5bb013a8a054926) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated minimal Node version to 22.15

- [#6372](https://github.com/saleor/saleor-dashboard/pull/6372) [`05d8ab2`](https://github.com/saleor/saleor-dashboard/commit/05d8ab248cd9dcf68460182aeb1796cddb93b71f) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated Storybook to 10.2.12

- [#6374](https://github.com/saleor/saleor-dashboard/pull/6374) [`053c6ca`](https://github.com/saleor/saleor-dashboard/commit/053c6ca47b912002647fdf95e5e742f8d2e96cf5) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed path to payment methods assets

- [#6386](https://github.com/saleor/saleor-dashboard/pull/6386) [`5e22bb2`](https://github.com/saleor/saleor-dashboard/commit/5e22bb2384ea8909babdd64074b84e295778ee26) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed customer selection component in Draft Order page, where custom email could not have been added.

- [#6371](https://github.com/saleor/saleor-dashboard/pull/6371) [`ab46371`](https://github.com/saleor/saleor-dashboard/commit/ab463717010f780c74ef7472e5bb013a8a054926) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Removed .nvmrc, in favor of pacakge.json engines filed

- [#6367](https://github.com/saleor/saleor-dashboard/pull/6367) [`be5c413`](https://github.com/saleor/saleor-dashboard/commit/be5c413fc436c24904cbbbc0b1cffa434d9f6aaa) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added deployment of Storybook to Chromaitc via GitHub actions

- [#6360](https://github.com/saleor/saleor-dashboard/pull/6360) [`8a3c66d`](https://github.com/saleor/saleor-dashboard/commit/8a3c66d2ec8b5e735b68d48d171048879647b0a3) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Filtering in "Assign ..." modals is not available in all contexts. Previously filtering feature was available only in product update page.

- [#6377](https://github.com/saleor/saleor-dashboard/pull/6377) [`d310e49`](https://github.com/saleor/saleor-dashboard/commit/d310e499fb6e3e5c15942ee4a4d8ffdbe2eb7630) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added breadcrumbs to Category Details page. Now entire category path will be visible, instead of only showing the current one (e.g. Apparel / Men / T-Shirts)

- [#6383](https://github.com/saleor/saleor-dashboard/pull/6383) [`f25222b`](https://github.com/saleor/saleor-dashboard/commit/f25222bea7243be7428d2bda744007e88b342a85) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed filters that map to single-value fields (e.g. "Is published", boolean flags, date ranges) being added multiple times in the filter panel.
  Duplicate rows silently overwrote each other, with only the last value taking effect. Single-value filters are now correctly limited to one occurrence, meaning they cannot be selected when adding new filter line.

- [#6370](https://github.com/saleor/saleor-dashboard/pull/6370) [`271928b`](https://github.com/saleor/saleor-dashboard/commit/271928ba0e673d79cb85ae15e266e5b056cca78b) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Extend search input width to prevent placeholder text from being cut off

- [#6384](https://github.com/saleor/saleor-dashboard/pull/6384) [`f820904`](https://github.com/saleor/saleor-dashboard/commit/f820904f754467cdb3ac3c85418ca0ea2fa03c00) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fix product attribute filters for `CATEGORY` and `COLLECTION` reference types showing empty dropdown.
  Previously, filtering products by attributes that reference categories or collections would show no options in the value picker.

## 3.22.33

### Patch Changes

- [#6326](https://github.com/saleor/saleor-dashboard/pull/6326) [`4238398`](https://github.com/saleor/saleor-dashboard/commit/42383986648ce40c1d113a41aa191b6d62797a43) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added filtering to "Assign Category" modals based on categories query filter options, similar to existing filters on category list page.

- [#6355](https://github.com/saleor/saleor-dashboard/pull/6355) [`80b93f6`](https://github.com/saleor/saleor-dashboard/commit/80b93f6d79fd7f54d46b0609d6bd927ce4e4a20d) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Added "Address Validation" setting to the site settings page, allowing admins to preserve address fields that fall outside a country's standard format instead of having them removed during validation.

  Requires Saleor [3.22.38](https://github.com/saleor/saleor/releases/tag/3.22.38)

- [#6350](https://github.com/saleor/saleor-dashboard/pull/6350) [`51575d1`](https://github.com/saleor/saleor-dashboard/commit/51575d12910355e23c1982a7836bf15083d45a1a) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Extend site settings with webhook emission section - allow changing `useLegacyUpdateWebhookEmission` flag

- [#6352](https://github.com/saleor/saleor-dashboard/pull/6352) [`3b4e59c`](https://github.com/saleor/saleor-dashboard/commit/3b4e59c737c52f9ab473e80e0b2fdb4ae594057a) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Fix Gift Cards search to use `giftCards.search` query parameter instead of filtering by `code`. This enables searching gift cards by email, user name, and code rather than only by exact code match.

- [#6356](https://github.com/saleor/saleor-dashboard/pull/6356) [`8c5f075`](https://github.com/saleor/saleor-dashboard/commit/8c5f0754d863a7f4a25487982ea3fbc892bb822e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fix pnpm audit security vulnerabilities by adding dependency overrides for ajv, and bumping qs to a patched version. Suppress minimatch CVE-2026-26996 (ReDoS) via auditConfig since upgrading to minimatch 10.x breaks Jest coverage instrumentation.

- [#6348](https://github.com/saleor/saleor-dashboard/pull/6348) [`49308be`](https://github.com/saleor/saleor-dashboard/commit/49308be632e06e0d041087b1042fbc9a16296ffc) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fix mapping VISA payment method in Transaction view. Now VISA logo is displayed correctly

- [#6349](https://github.com/saleor/saleor-dashboard/pull/6349) [`496f688`](https://github.com/saleor/saleor-dashboard/commit/496f6888e22d442a47f77c575c479d06717fbef5) Thanks [@chrislaai](https://github.com/chrislaai)! - Update the API_URL in .env.template

- [#6363](https://github.com/saleor/saleor-dashboard/pull/6363) [`1d78e48`](https://github.com/saleor/saleor-dashboard/commit/1d78e48300a47e832b37ba8be8b780ca053f13a0) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added a hint (Ripple) on the installed extensions page to notify users about the new app problems feature, which shows issues with apps directly in the extensions list.

- [#6283](https://github.com/saleor/saleor-dashboard/pull/6283) [`fca0cbf`](https://github.com/saleor/saleor-dashboard/commit/fca0cbf41abc46b5f05da3d607bbfecc6cd62b00) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added app problems display to the installed extensions list. Each app now shows reported problems with severity badges, timestamps, and dismissal support. The "Open the app" action link is only shown for third-party apps. Requires Saleor 3.22+.

  :::warning
  This release _requires_ Saleor core [`3.22.36`](https://github.com/saleor/saleor/releases/tag/3.22.36). Used with older version, Extensions page will break
  :::

## 3.22.32

### Patch Changes

- [#6340](https://github.com/saleor/saleor-dashboard/pull/6340) [`ccc005a`](https://github.com/saleor/saleor-dashboard/commit/ccc005a715c5834291630ad19c3808f30fa6593a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed debugging messages (warnings in browser console) where Dashboard confused actions from 3rd party, like browser extensions signals with AppBridge actions. Now warnings should only occur, when proper frame is sent, but with invalid events inside

- [#6323](https://github.com/saleor/saleor-dashboard/pull/6323) [`85e7f3f`](https://github.com/saleor/saleor-dashboard/commit/85e7f3f81e7f9c534ff7a8e9f87d9ed3a1d93cd4) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added new e2e tests for Saleor apps deployed in staging environment (internal). They check if app loads correctly and displays its settings

- [#6254](https://github.com/saleor/saleor-dashboard/pull/6254) [`a0011cc`](https://github.com/saleor/saleor-dashboard/commit/a0011cc9bc7f23deca89df61eeaaffd358e495ab) Thanks [@iharshyadav](https://github.com/iharshyadav)! - Fix product export with "Current search" filter option. The export mutation now correctly includes filter parameters when exporting products with the "Current search" scope, allowing users to export only filtered products as intended.

- [#6339](https://github.com/saleor/saleor-dashboard/pull/6339) [`23d946c`](https://github.com/saleor/saleor-dashboard/commit/23d946c24465d85c254aaf863e692e9d296e281d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Order Transaction will now display payment method details, like card brand or type.

- [#6327](https://github.com/saleor/saleor-dashboard/pull/6327) [`4f81c86`](https://github.com/saleor/saleor-dashboard/commit/4f81c86b5e244fedb3908bbce538cefbe454b498) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added filtering UI to "Assign Model" dialogs.
  This allows filtering by "Model type" when assigning values to Model reference attributes in products and product variants.

- [#6311](https://github.com/saleor/saleor-dashboard/pull/6311) [`61a484d`](https://github.com/saleor/saleor-dashboard/commit/61a484db5ff9891eb5e23533fd1765a649e55e7e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed issue when filtering products by parameters depending on channel (e.g. price) - previously filters didn't work correctly and always returned an empty list. Now filters will work correctly by passing correct channel value.

- [#6318](https://github.com/saleor/saleor-dashboard/pull/6318) [`cf1c8aa`](https://github.com/saleor/saleor-dashboard/commit/cf1c8aa1b5db738b22415764b472bf448d1bb978) Thanks [@mirekm](https://github.com/mirekm)! - Product availability diagnostics now skip shipping zone warnings for non-shippable products (digital goods, activation codes, etc.). Products with isShippingRequired: false on their product type will no longer see false positive warnings about missing shipping zones or unreachable warehouses via shipping.

- [#6333](https://github.com/saleor/saleor-dashboard/pull/6333) [`1739498`](https://github.com/saleor/saleor-dashboard/commit/1739498df428d728395436230df197b88ad4ade3) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed code splitting for `auth` and `configuration` chunks. Previously this code was included in the main bundle, skipping dynamic imports. Now it will only load when needed, which should improve performance.

- [#6324](https://github.com/saleor/saleor-dashboard/pull/6324) [`9ab34dc`](https://github.com/saleor/saleor-dashboard/commit/9ab34dcd90515abd1468fd55f62059693f1bd0e4) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed icon in theme switcher not showing

- [#6317](https://github.com/saleor/saleor-dashboard/pull/6317) [`160511f`](https://github.com/saleor/saleor-dashboard/commit/160511f88fa381e54f26d85c093dd586e03bab45) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated to storybook v10

- [#6311](https://github.com/saleor/saleor-dashboard/pull/6311) [`61a484d`](https://github.com/saleor/saleor-dashboard/commit/61a484db5ff9891eb5e23533fd1765a649e55e7e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added filtering to "Assign Variant" modals based on products query `where` options, similar to existing filters on product list page.

- [#6334](https://github.com/saleor/saleor-dashboard/pull/6334) [`5669ef5`](https://github.com/saleor/saleor-dashboard/commit/5669ef5cdcc8ed86959a3e3677d2fac253623d1a) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Maintanance: Added stories for Assign attribute value modals and configuration for mocking GraphQL responses in Storybook.

- [#6341](https://github.com/saleor/saleor-dashboard/pull/6341) [`4a45b49`](https://github.com/saleor/saleor-dashboard/commit/4a45b494c655ddd0ebd8b9abd96ed4a34e5f8c21) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added quick-paste of auth token to GraphQL Playground. Now to test queries as apps or specific users, you can paste bare token and full authorization header will be included.

## 3.22.31

### Patch Changes

- [#6310](https://github.com/saleor/saleor-dashboard/pull/6310) [`3693eb4`](https://github.com/saleor/saleor-dashboard/commit/3693eb47cfaaf03cce40208d6d3a6784d3c57ea3) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Updated @saleor/app-sdk and added support for `popupClose` action. Since this release, app will be able to close the popup via code

- [#6292](https://github.com/saleor/saleor-dashboard/pull/6292) [`0bdad3e`](https://github.com/saleor/saleor-dashboard/commit/0bdad3e686c7473eae5182336b0f49a910623e0e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed data-fetching in Order details page. Now when line items are changed, order summary (total, shipping price, etc.) are updated. Previously these values were not updated and displayed stale data.

- [#6292](https://github.com/saleor/saleor-dashboard/pull/6292) [`0bdad3e`](https://github.com/saleor/saleor-dashboard/commit/0bdad3e686c7473eae5182336b0f49a910623e0e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed e2e tests: updated assertions for notifications, datagrid, gift cards

## 3.22.30

### Patch Changes

- [#6305](https://github.com/saleor/saleor-dashboard/pull/6305) [`b53b0d7`](https://github.com/saleor/saleor-dashboard/commit/b53b0d7433eb423b6ba43d3e5dbc11d82cae3749) Thanks [@mirekm](https://github.com/mirekm)! - Fix broken pagination in simple product create mutation

- [#6306](https://github.com/saleor/saleor-dashboard/pull/6306) [`cf68ca5`](https://github.com/saleor/saleor-dashboard/commit/cf68ca54f43bae44749637a092d7792605420492) Thanks [@mirekm](https://github.com/mirekm)! - New products are now created unpublished, unavailable, and unlisted by default

## 3.22.29

### Patch Changes

- [#6284](https://github.com/saleor/saleor-dashboard/pull/6284) [`1a8279b`](https://github.com/saleor/saleor-dashboard/commit/1a8279b4f104220a6e0e79bcbccd8364cfa97831) Thanks [@xseignard](https://github.com/xseignard)! - Added metadata editing dialog for warehouses, allowing users to manage both public and private metadata through a dedicated modal accessible from the warehouse details page.

- [#6299](https://github.com/saleor/saleor-dashboard/pull/6299) [`cee423f`](https://github.com/saleor/saleor-dashboard/commit/cee423f98f59f76842482236e7d5bbab971222cf) Thanks [@mirekm](https://github.com/mirekm)! - Fix visibility of checkboxes (when focused) in DataGrid

- [#6300](https://github.com/saleor/saleor-dashboard/pull/6300) [`57e859a`](https://github.com/saleor/saleor-dashboard/commit/57e859a13b6b9e1670c358a9ad2291a63356c0f2) Thanks [@mirekm](https://github.com/mirekm)! - Fix variant form initialisation

- [#6285](https://github.com/saleor/saleor-dashboard/pull/6285) [`d65d066`](https://github.com/saleor/saleor-dashboard/commit/d65d06657d599c7a638c5b164acd3cb32fdee68f) Thanks [@mirekm](https://github.com/mirekm)! - Improved Variants Generator to support required non-selection attributes with a dedicated tab. Also added contextual tooltips explaining why generation is disabled.

- [#6301](https://github.com/saleor/saleor-dashboard/pull/6301) [`d097e37`](https://github.com/saleor/saleor-dashboard/commit/d097e370223d4088257994268409f4f863f8a09f) Thanks [@mirekm](https://github.com/mirekm)! - Attribute configuration: allow users to filter attribute values by slug or name when there are more than 5 values.

- [#6276](https://github.com/saleor/saleor-dashboard/pull/6276) [`d0f142e`](https://github.com/saleor/saleor-dashboard/commit/d0f142e077b11f44d18f8e7e40a621c2416d13cf) Thanks [@mirekm](https://github.com/mirekm)! - Improve table design consistency across the dashboard with unified styling for ResponsiveTable components, better loading states, and improved scroll behavior for variant navigation

## 3.22.28

### Patch Changes

- [#6266](https://github.com/saleor/saleor-dashboard/pull/6266) [`2983f07`](https://github.com/saleor/saleor-dashboard/commit/2983f07a934e00bdadfc535e6cf199f331a06b82) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Refactored filtering logic in Product selection modal, shouldn't introduce any changes for users

- [#6273](https://github.com/saleor/saleor-dashboard/pull/6273) [`c16e37a`](https://github.com/saleor/saleor-dashboard/commit/c16e37acfd15488b2b5be10d23dfc024021e9f92) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Update lodash version to `4.17.23`

- [#6257](https://github.com/saleor/saleor-dashboard/pull/6257) [`57cef53`](https://github.com/saleor/saleor-dashboard/commit/57cef5304ea96f4d178a790833998dd5d2e2ba8e) Thanks [@mirekm](https://github.com/mirekm)! - Added bulk variant generator - Quickly create all product variant combinations by selecting attribute values, with live preview, optional SKU/stock defaults, and automatic skipping of existing variants.

- [#6270](https://github.com/saleor/saleor-dashboard/pull/6270) [`a38274b`](https://github.com/saleor/saleor-dashboard/commit/a38274b84aca391954fef6eff3dea159ffa9a6a6) Thanks [@mirekm](https://github.com/mirekm)! - Improve variant attributes discoverability

  Added better messaging for variant attributes in both Product Type and Variant views.

- [#6278](https://github.com/saleor/saleor-dashboard/pull/6278) [`21eacd7`](https://github.com/saleor/saleor-dashboard/commit/21eacd7b71cc4a55db630b3a41d0d5fd9aaff719) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fix combobox components in Attribute selection. "Add new value" option was added again for clear UX. New values are added when clicked "Save" in the form, like previously. Fixed fetching more items in the combobox: now when user enters a value in the input, we fetch options using input from user as `query` parameter.

- [#6274](https://github.com/saleor/saleor-dashboard/pull/6274) [`3b0ec28`](https://github.com/saleor/saleor-dashboard/commit/3b0ec2836a26c62bb4506da00e480059dee21e2f) Thanks [@mirekm](https://github.com/mirekm)! - Unify success notification messages
  - Pattern: {Entity} {action} - e.g., "Product updated", "Order cancelled"
  - Past tense - the action is complete
  - No filler words - avoid "successfully", "has been", "was"
  - Specific over generic - avoid commonMessages.savedChanges, use contextual messages
  - Compound actions use comma - "Products returned, refund granted"

- [#6277](https://github.com/saleor/saleor-dashboard/pull/6277) [`ace3e01`](https://github.com/saleor/saleor-dashboard/commit/ace3e019d06f3969963e9ffe5c5528258a630081) Thanks [@mirekm](https://github.com/mirekm)! - Redesigned product availability panel with built-in diagnostics. The new panel identifies configuration issues preventing purchase (missing prices, no stock, inactive channels) and includes a "Test" button to verify actual storefront visibility via the public API. Scheduling for publication and availability dates is now supported directly in the panel.

- [#6280](https://github.com/saleor/saleor-dashboard/pull/6280) [`b193657`](https://github.com/saleor/saleor-dashboard/commit/b193657a7314069805724da28ff5bcfbd4cfde70) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Remove intrusive error on app invalid action and rely on console logs for better debugging.

## 3.22.27

### Patch Changes

- [#6268](https://github.com/saleor/saleor-dashboard/pull/6268) [`6c31454`](https://github.com/saleor/saleor-dashboard/commit/6c31454b9433ac9dd040472e1fa911e30c98407d) Thanks [@mirekm](https://github.com/mirekm)! - Fix accidental exiting of GraphQL Playground by pressing Esc

- [#6267](https://github.com/saleor/saleor-dashboard/pull/6267) [`7eb3eaf`](https://github.com/saleor/saleor-dashboard/commit/7eb3eafb8731f90092df758809c2cad4d668eeb5) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Replaced custom Combobox component with one provided by MacawUI library. This solves bug with incorrect value rendering in Chromium 144

- [#6250](https://github.com/saleor/saleor-dashboard/pull/6250) [`472d0cd`](https://github.com/saleor/saleor-dashboard/commit/472d0cda9657aae75f017f4c0284d9e2b3473327) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Improved display of Links. Now they inherit size of the parent element, usually paragraph. Links should no longer looks strange within text blocks

- [#6265](https://github.com/saleor/saleor-dashboard/pull/6265) [`813da60`](https://github.com/saleor/saleor-dashboard/commit/813da6060d72e1a03cd3c832bc0c31568e32c0d0) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated pnpm settings to be more strict about installed packages: minimum age 24h, cannot use downgraded security (e.g. trusted publisher -> untrusted), dependencies resolving to git repo or tarball

- [#6207](https://github.com/saleor/saleor-dashboard/pull/6207) [`6b89f21`](https://github.com/saleor/saleor-dashboard/commit/6b89f217e19167b2e39befe11c3cf0990b5f6f79) Thanks [@mirekm](https://github.com/mirekm)! - Redesigned toast notifications for better user experience:
  - **Notifications now stack compactly** instead of flooding the screen
  - **Refined visual design** that's less disruptive and better aligned with the dashboard aesthetic
  - **Long messages expand on hover** with "Show more/less" toggle instead of being truncated
  - **Error notifications persist** until manually dismissed

  **Next up:** Refining notification message copy for clarity and consistency across the dashboard.

## 3.22.26

### Patch Changes

- [#6256](https://github.com/saleor/saleor-dashboard/pull/6256) [`8bed1a4`](https://github.com/saleor/saleor-dashboard/commit/8bed1a4f9ae61019b30eb3d4eae902a3de59f402) Thanks [@lkostrowski](https://github.com/lkostrowski)! - When reference-type attribute is being selected in product variant page, selected references should now properly display label instead of ID

- [#6262](https://github.com/saleor/saleor-dashboard/pull/6262) [`2934387`](https://github.com/saleor/saleor-dashboard/commit/2934387578c62d563a0c769b6c5a9716975f80ad) Thanks [@mirekm](https://github.com/mirekm)! - Fixed bug introduced in Chromium 144, where some of custom Comboboxes were broken and their value was reset to empty. Components were replaced with Combobox from Macaw UI

## 3.22.25

### Patch Changes

- [#6243](https://github.com/saleor/saleor-dashboard/pull/6243) [`1a04311`](https://github.com/saleor/saleor-dashboard/commit/1a043114383f657839a441e7a40b9c5f3a1e0965) Thanks [@NyanKiyoshi](https://github.com/NyanKiyoshi)! - Added support for [devcontainers] to facilitate local development.

  [devcontainers]: https://containers.dev/

- [#6226](https://github.com/saleor/saleor-dashboard/pull/6226) [`1486e12`](https://github.com/saleor/saleor-dashboard/commit/1486e1207176b6cf571a22c0c8b7c7146c9755c6) Thanks [@mirekm](https://github.com/mirekm)! - Prevent accidental variant metadata edits from order context

  Previously, users could edit product variant metadata directly from the Order Line Metadata dialog. This could be misleading because variant metadata is shared across all orders—changes made here would affect the variant globally, not just this order.

  Variant metadata is now displayed as read-only in the order context, with a direct link to the variant page for intentional edits.

- [#6242](https://github.com/saleor/saleor-dashboard/pull/6242) [`8a48470`](https://github.com/saleor/saleor-dashboard/commit/8a484705dbc85d93cc9aa05ba6924865c8b203cb) Thanks [@mirekm](https://github.com/mirekm)! - Redesigned "What's New" modal with timeline layout, type badges, and improved visual hierarchy for better readability.

- [#6255](https://github.com/saleor/saleor-dashboard/pull/6255) [`02197fd`](https://github.com/saleor/saleor-dashboard/commit/02197fd8a0eb6d9efbd0c904cb93c0a87ee0a557) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed a bug that prevented creating refunds when clicked "Set maximal quantities" button on Order Return & replace page

- [#6251](https://github.com/saleor/saleor-dashboard/pull/6251) [`ce04007`](https://github.com/saleor/saleor-dashboard/commit/ce040077c57bf067e67132048d23387cde2a4d6d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed bold border in configuration page cards

- [#6200](https://github.com/saleor/saleor-dashboard/pull/6200) [`f824411`](https://github.com/saleor/saleor-dashboard/commit/f8244119445e5c969c91480893559cc19fe65cba) Thanks [@mirekm](https://github.com/mirekm)! - New capture dialog for capturing payments with support for:
  - Full and partial authorization status indicators
  - Custom capture amount input with currency-aware decimal validation
  - Order balance and transaction-level capture tracking
  - Outcome prediction showing resulting order status

- [#6245](https://github.com/saleor/saleor-dashboard/pull/6245) [`bc27812`](https://github.com/saleor/saleor-dashboard/commit/bc278122cb81f6303cdee816e35c929043209254) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated `qs`, and patched `posthog` to use packages without security warnings

## 3.22.24

### Patch Changes

- [#6238](https://github.com/saleor/saleor-dashboard/pull/6238) [`2b2311e`](https://github.com/saleor/saleor-dashboard/commit/2b2311eb2a0a98567efbbe5eef5c3daf66eeeb92) Thanks [@mirekm](https://github.com/mirekm)! - - Fixed broken question mark icons in Product Type variant attributes view

- [#6233](https://github.com/saleor/saleor-dashboard/pull/6233) [`e5b2c3c`](https://github.com/saleor/saleor-dashboard/commit/e5b2c3c634c2ea46a31b31d5291e03231e7ade1e) Thanks [@mirekm](https://github.com/mirekm)! - Fixed info icon sizing and alignment in Product details view attributes. Info icons are now consistently small (16px) and properly aligned with text labels.

- [#6225](https://github.com/saleor/saleor-dashboard/pull/6225) [`f7ef997`](https://github.com/saleor/saleor-dashboard/commit/f7ef9972d9f9ca69681aee68a4967ec5450958b7) Thanks [@mirekm](https://github.com/mirekm)! - Move Cloud env link to the Saleor Dashboard top-left logo hover state

- [#6165](https://github.com/saleor/saleor-dashboard/pull/6165) [`f5d17f8`](https://github.com/saleor/saleor-dashboard/commit/f5d17f8dc869e4925bd804a7c2ab8fae2e95f96c) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Modals for assigning Products will now show Filter button.
  This means that list in the modal can now be filtered based on the same conditions available on the Product list page.
  This new UI will also display constraints based on context (e.g. limited Product type filter, based on Reference Types config when assigning attribute).

## 3.22.23

### Patch Changes

- [#6227](https://github.com/saleor/saleor-dashboard/pull/6227) [`2db65da`](https://github.com/saleor/saleor-dashboard/commit/2db65da3b027e7736388fa60490532dbff4301e0) Thanks [@mirekm](https://github.com/mirekm)! - Added confirmation dialog ("Leave without saving changes?") to prevent accidental data loss when closing metadata dialogs with unsaved changes:
  - Order metadata dialog
  - Order fulfillment metadata dialog
  - Order line metadata dialog

- [#6224](https://github.com/saleor/saleor-dashboard/pull/6224) [`adb6abe`](https://github.com/saleor/saleor-dashboard/commit/adb6abe535a2967a191bac76c0940c6090e2e0dc) Thanks [@mirekm](https://github.com/mirekm)! - Use Tooltip component for info icon and dates in timeline

- [#6223](https://github.com/saleor/saleor-dashboard/pull/6223) [`974e327`](https://github.com/saleor/saleor-dashboard/commit/974e327f1ee52dacddd67b719b7f10007200d0b3) Thanks [@mirekm](https://github.com/mirekm)! - Fix removing saved filters

- [#6222](https://github.com/saleor/saleor-dashboard/pull/6222) [`f21cadf`](https://github.com/saleor/saleor-dashboard/commit/f21cadf38995c9901aa40bc4f654167c037e180b) Thanks [@mirekm](https://github.com/mirekm)! - Remove redundant elements in the main titles

## 3.22.22

### Patch Changes

- [#6217](https://github.com/saleor/saleor-dashboard/pull/6217) [`9670756`](https://github.com/saleor/saleor-dashboard/commit/967075601bedbd199715c746f3e953288d4965a8) Thanks [@mirekm](https://github.com/mirekm)! - Transaction actions: The Capture button is now directly visible on transaction cards for quicker access, while destructive actions like Cancel remain safely tucked in the menu.

- [#6178](https://github.com/saleor/saleor-dashboard/pull/6178) [`33d7143`](https://github.com/saleor/saleor-dashboard/commit/33d71430997daeef3b408c9f75e2d8dfa1567f12) Thanks [@mirekm](https://github.com/mirekm)! - Update order Transactions cards

- [#6189](https://github.com/saleor/saleor-dashboard/pull/6189) [`0e6e5a3`](https://github.com/saleor/saleor-dashboard/commit/0e6e5a3f7e0da47415d79a17f1423c9939d6f42c) Thanks [@mirekm](https://github.com/mirekm)! - Introduced a redesigned "Order summary" section that unifies order details and payment information across all order types, including Drafts and Unconfirmed orders. The updated "Order value" breakdown now clearly separates subtotal, taxes, discounts, and shipping. Additionally, a new "Payments summary" section has been added, featuring a dedicated "no data" state when no payments are present.

- [#6213](https://github.com/saleor/saleor-dashboard/pull/6213) [`e2ca67b`](https://github.com/saleor/saleor-dashboard/commit/e2ca67b92745fedc62ad704fd66b0f3702a3d8dd) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed redirection between Customer Details -> See all orders to Orders List (which this customer selected). Now filter is properly set on the URL and only relevant orders are displayed

## 3.22.21

### Patch Changes

- [#6196](https://github.com/saleor/saleor-dashboard/pull/6196) [`5f22cde`](https://github.com/saleor/saleor-dashboard/commit/5f22cded76c3736447dae769b6564fe6fd05e4d9) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Invalid event sent from app to dashboard will not throw anymore, but gracefully show notification

- [#6150](https://github.com/saleor/saleor-dashboard/pull/6150) [`e0f798c`](https://github.com/saleor/saleor-dashboard/commit/e0f798cf09b7fb761febdc57b653155644fe6329) Thanks [@mirekm](https://github.com/mirekm)! - Fix and redesign Order history

- [#6205](https://github.com/saleor/saleor-dashboard/pull/6205) [`fb40e57`](https://github.com/saleor/saleor-dashboard/commit/fb40e57ab0c6a5842c87fbfe03c3e2486019e3b9) Thanks [@mirekm](https://github.com/mirekm)! - Fix main title overflow

- [#6168](https://github.com/saleor/saleor-dashboard/pull/6168) [`c366f94`](https://github.com/saleor/saleor-dashboard/commit/c366f9487affa218ab04ff0b9c0ebfae54a585ed) Thanks [@mirekm](https://github.com/mirekm)! - Cleanup order's Customer Details and Addresses sections

- [#6204](https://github.com/saleor/saleor-dashboard/pull/6204) [`dacee7d`](https://github.com/saleor/saleor-dashboard/commit/dacee7de926a45c8c8ee91284882e18fcdb35fae) Thanks [@mirekm](https://github.com/mirekm)! - New label for ConfirmButton error state

- [#6196](https://github.com/saleor/saleor-dashboard/pull/6196) [`5f22cde`](https://github.com/saleor/saleor-dashboard/commit/5f22cded76c3736447dae769b6564fe6fd05e4d9) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Clipboard operations no longer crash the website if browser permissions are not enabled

- [#6206](https://github.com/saleor/saleor-dashboard/pull/6206) [`a0893de`](https://github.com/saleor/saleor-dashboard/commit/a0893deb0a4b78ba4c69a6a220d48049ac4af78c) Thanks [@mirekm](https://github.com/mirekm)! - Improve icons color consistency with timeline

- [#6208](https://github.com/saleor/saleor-dashboard/pull/6208) [`bcb4854`](https://github.com/saleor/saleor-dashboard/commit/bcb485469a0327a518deb3d91dfb68b8501c8e61) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added UI to control "automatic checkout completion" from the dashboard settings page. What previously was allowed only via graphQL, now can be controlled easily by staff.

## 3.22.20

### Patch Changes

- [#6195](https://github.com/saleor/saleor-dashboard/pull/6195) [`c9ed5f7`](https://github.com/saleor/saleor-dashboard/commit/c9ed5f7d2ac75658218fc860ef4886bd9de95fe1) Thanks [@wcislo-saleor](https://github.com/wcislo-saleor)! - Added "Allow legacy gift card use" flag to Channel configuration

- [#6188](https://github.com/saleor/saleor-dashboard/pull/6188) [`7833de8`](https://github.com/saleor/saleor-dashboard/commit/7833de81a816fc4298fd73be58d5377de2b98a00) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated `@saleor/macaw-ui-next` to `1.4.1`. This version should resolve potential issues with React 18+ timing crashes

## 3.22.19

### Patch Changes

- [#6172](https://github.com/saleor/saleor-dashboard/pull/6172) [`5373ccd`](https://github.com/saleor/saleor-dashboard/commit/5373ccdb3571e1294008224cf911bcd79f1b56b7) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Update app-sdk package to 1.4.0

- [#6177](https://github.com/saleor/saleor-dashboard/pull/6177) [`cdf694d`](https://github.com/saleor/saleor-dashboard/commit/cdf694dd083de4a12ebbe67b86ba56ed50f7d79a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Changed Address component to use modern MacawUI text inputs

- [#6174](https://github.com/saleor/saleor-dashboard/pull/6174) [`dbe7709`](https://github.com/saleor/saleor-dashboard/commit/dbe7709d27287a9280119073f1d4217c15a39210) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated `@saleor/app-sdk` to `1.5.0`.
  `next` should no longer be automatically installed with Saleor Dashboard. Previously this package installed into `node_modules`, even though it wasn't used.

- [#6185](https://github.com/saleor/saleor-dashboard/pull/6185) [`995c330`](https://github.com/saleor/saleor-dashboard/commit/995c330af5564c110d6226239289ece3281a8b43) Thanks [@mirekm](https://github.com/mirekm)! - Improve replaced icons visual consistency

- [#6180](https://github.com/saleor/saleor-dashboard/pull/6180) [`4de2650`](https://github.com/saleor/saleor-dashboard/commit/4de265041e98106868c79b2b86113fdbf517704e) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed attribute tooltip icon size

- [#6179](https://github.com/saleor/saleor-dashboard/pull/6179) [`8584e5f`](https://github.com/saleor/saleor-dashboard/commit/8584e5fee1adff5efb930dc1ebc9a9c3fb967c4d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Icons overhaul part 1: Removed some old icons with fresh Lucide icons

- [#6186](https://github.com/saleor/saleor-dashboard/pull/6186) [`adddfde`](https://github.com/saleor/saleor-dashboard/commit/adddfde2b97f31e7a7b0b0f63fd4a684dcbdcd47) Thanks [@mirekm](https://github.com/mirekm)! - Fix sizing of the main datagrid based views

## 3.22.18

### Patch Changes

- [#6170](https://github.com/saleor/saleor-dashboard/pull/6170) [`03fc5a0`](https://github.com/saleor/saleor-dashboard/commit/03fc5a018d2376191015798a188fe66f7a61ba75) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Configured build to minify built code. This change should increase overall performance and loading speed.

- [#6166](https://github.com/saleor/saleor-dashboard/pull/6166) [`10d1d92`](https://github.com/saleor/saleor-dashboard/commit/10d1d925058bd99f386f46ffde4bed373003b9a6) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Enabled React Strict mode for development

## 3.22.17

### Patch Changes

- [#6154](https://github.com/saleor/saleor-dashboard/pull/6154) [`52b7665`](https://github.com/saleor/saleor-dashboard/commit/52b76653848d0aa7a3ab6ca2c51ef99c8d92637f) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fix bug where TRANSLATION_MORE_ACTIONS extension mount didn't send event if translation was empty

## 3.22.16

### Patch Changes

- [#6155](https://github.com/saleor/saleor-dashboard/pull/6155) [`2cac4ef`](https://github.com/saleor/saleor-dashboard/commit/2cac4ef453a847335aaf88d8419b88cf49e218ce) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed broken permissions on product edit page, if user did not have MANAGE_PRODUCT_TYPES_AND_ATTRIBUTES permission. It was caused by "Attribute" object being fetched with privateMetadata on every page, not only "attribute edit" page

## 3.22.15

### Patch Changes

- [#6149](https://github.com/saleor/saleor-dashboard/pull/6149) [`746184a`](https://github.com/saleor/saleor-dashboard/commit/746184a14578a4072343ad96200770094a337ec4) Thanks [@mirekm](https://github.com/mirekm)! - Fix typo in Delete Draft Order view

- [#6144](https://github.com/saleor/saleor-dashboard/pull/6144) [`4d0d1dc`](https://github.com/saleor/saleor-dashboard/commit/4d0d1dc01936298dfca1158787f79b2e253bdd9c) Thanks [@mirekm](https://github.com/mirekm)! - Fix "Payments summary" pill colors in dark mode

- [#6148](https://github.com/saleor/saleor-dashboard/pull/6148) [`0b242e4`](https://github.com/saleor/saleor-dashboard/commit/0b242e4caad7011cc1d146e8a7a19a6e73a12bde) Thanks [@mirekm](https://github.com/mirekm)! - Fix order related pills consistency and semantics

- [#6145](https://github.com/saleor/saleor-dashboard/pull/6145) [`e28787f`](https://github.com/saleor/saleor-dashboard/commit/e28787f536b24606f2ec3d1dbd8abc792d224ff1) Thanks [@mirekm](https://github.com/mirekm)! - Until we have better support for skeletons, replace the spinning throbber with a dash-based animation.

- [#6139](https://github.com/saleor/saleor-dashboard/pull/6139) [`0cccea0`](https://github.com/saleor/saleor-dashboard/commit/0cccea01da34f99a416cf1e63b4c2a2a803bca4b) Thanks [@kzuraw](https://github.com/kzuraw)! - Fix order fulfillment page - don't require quantity to be set if warehouse is not selected

- [#6014](https://github.com/saleor/saleor-dashboard/pull/6014) [`9ee100d`](https://github.com/saleor/saleor-dashboard/commit/9ee100d3710c475ec39fb6a40f9c831ce688e5ee) Thanks [@mariobrgomes](https://github.com/mariobrgomes)! - Fixed shipping weight field not appearing when editing simple products. The weight field now displays correctly on the product edit page and updates are properly saved to the backend. Users can now also clear the weight by setting it to an empty string, which sends null to the backend. Weight handling is now consistent across product creation, product updates, and variant updates.

- [#6136](https://github.com/saleor/saleor-dashboard/pull/6136) [`84cac1e`](https://github.com/saleor/saleor-dashboard/commit/84cac1e6b1eb541da9132efd45ba85ac30e367f8) Thanks [@kzuraw](https://github.com/kzuraw)! - Refactor PaymentsSummary component to simplify rendering logic and remove unused OrderDetailsViewModel methods

- [#6137](https://github.com/saleor/saleor-dashboard/pull/6137) [`cce1339`](https://github.com/saleor/saleor-dashboard/commit/cce1339a9af15fbcfb18acb801d28299451d38a3) Thanks [@kzuraw](https://github.com/kzuraw)! - Fixes order value for tax

- [#6142](https://github.com/saleor/saleor-dashboard/pull/6142) [`f52e048`](https://github.com/saleor/saleor-dashboard/commit/f52e048970fbe1048567aff09aba47bb19be777e) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Adjust the `CustomerDetailsPage` component to trigger a single mutation when metadata changes. This update ensures that only one `customerMetadataUpdated` webhook is generated, preventing duplication.

- [#6146](https://github.com/saleor/saleor-dashboard/pull/6146) [`0cddff8`](https://github.com/saleor/saleor-dashboard/commit/0cddff8c8fe2f10d7ddca3ec88af439dc74d486c) Thanks [@mirekm](https://github.com/mirekm)! - Add `Go to/Create Product Type` entry to the Cmd+K menu

- [#6147](https://github.com/saleor/saleor-dashboard/pull/6147) [`62f5706`](https://github.com/saleor/saleor-dashboard/commit/62f5706dee0bc0dbb68c6017272c051b24b7ef56) Thanks [@mirekm](https://github.com/mirekm)! - Improve additional info that we provide for fulfillment groups

## 3.22.14

### Patch Changes

- [#6122](https://github.com/saleor/saleor-dashboard/pull/6122) [`62f2911`](https://github.com/saleor/saleor-dashboard/commit/62f29118a7e2cf315d609a42c8575cfa6385c011) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Redesign order details payments and transactions section

  Introduced new `OrderSummary` component that consolidates order value and payments information into a unified, two-column layout. The new design provides:
  - **Order Value column**: Displays subtotal, shipping, taxes, discounts, and gift cards with clear itemization
  - **Payments Summary column**: Shows payment status, authorized/captured/refunded amounts, and transaction state
  - **Improved visual hierarchy**: Card-based layout with clear separation between order value and payment status
  - **Better payment flow handling**: Distinct UI for legacy payments API vs. transactions API
  - **Enhanced transaction display**: Consolidated view of all payment transactions with status pills

  This redesign improves clarity when reviewing order financial information and payment states.

- [#6128](https://github.com/saleor/saleor-dashboard/pull/6128) [`787c5fa`](https://github.com/saleor/saleor-dashboard/commit/787c5fab9a58d0b28705601eff53496d9f2aa701) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Remove focus border from datagrid cells while preserving header click highlight

  Previously, clicking on datagrid cells displayed a visible focus border around the cell. The border has been removed by setting `drawFocusRing={false}` on the DataEditor component, while maintaining the header selection color functionality.

- [#6132](https://github.com/saleor/saleor-dashboard/pull/6132) [`75826b1`](https://github.com/saleor/saleor-dashboard/commit/75826b104369678982b28ef057c26053d950a516) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed bug with App (with extensions) installation - now validation on the frontend checks new API fields properly

## 3.22.13

### Patch Changes

- [#6090](https://github.com/saleor/saleor-dashboard/pull/6090) [`4c24b50`](https://github.com/saleor/saleor-dashboard/commit/4c24b508a69276fb6d7dabb30009a61c7a556796) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fix visual regressions introduced in 3.22.12: missing sort arrow on datagrid when column is focused and changing order of buttons on order metadata / order line metadata dialogs to match other places in dashboard.

- [#6081](https://github.com/saleor/saleor-dashboard/pull/6081) [`7b2d6d2`](https://github.com/saleor/saleor-dashboard/commit/7b2d6d24688d77bde321b89d98a8b02dbd69874a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Dashboard now uses new API to filter appExtensions query - `mountName` instead `mount`

- [#6097](https://github.com/saleor/saleor-dashboard/pull/6097) [`989aa1d`](https://github.com/saleor/saleor-dashboard/commit/989aa1d66dea035a1b7fc57447b2cb7a0a1a11ac) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fix row checkbox visibility in DataGrid by overriding rowMarkerTheme accentColor. Previously, checked row checkboxes had light gray background with white checkmark, making them invisible. Now they use dark text color for background, matching header checkbox appearance.

- [#6093](https://github.com/saleor/saleor-dashboard/pull/6093) [`77ce8c2`](https://github.com/saleor/saleor-dashboard/commit/77ce8c23bc863d0da6eedf5219b61a9f34699308) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Add fulfillment metadata editing with button and modal dialog. Replace cancel fulfillment trash icon with dropdown menu. Improve tracking number copy button to show only on hover.

- [#6100](https://github.com/saleor/saleor-dashboard/pull/6100) [`90e5db9`](https://github.com/saleor/saleor-dashboard/commit/90e5db90272170e8b1584c378d02a21df999589d) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improve order details datagrid visual polish

  Enhanced the visual appearance of order details datagrids with the following improvements:
  - Refined column selection styling to use a more subtle hover color, creating a cleaner visual experience when selecting columns
  - Improved fulfillment card spacing by making the last card's bottom border white, providing better visual separation from surrounding content
  - Fixed visual clutter by hiding the drag handle icon on the empty spacing column
  - Added left padding and adjusted spacing for better content alignment
  - Enhanced draft order cards with subtle shadows for improved depth perception
  - Refined font sizing for better readability

  These changes improve the overall visual consistency and polish of the order management interface.

- [#6098](https://github.com/saleor/saleor-dashboard/pull/6098) [`b7b0ed1`](https://github.com/saleor/saleor-dashboard/commit/b7b0ed1c69cce94eeaffae6184b99d82f9116184) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improve draft order line item management with quick actions

  Order draft line items now feature a row action bar for faster access to common operations. Metadata can be viewed via the metadata icon button, while additional actions (product details, remove item) are available through the menu dropdown.

- [#6082](https://github.com/saleor/saleor-dashboard/pull/6082) [`290c67e`](https://github.com/saleor/saleor-dashboard/commit/290c67ed7f4e1e9d447ee3c872c9be5c044a908d) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improved order fulfillment cards with better keyboard accessibility - tracking number copy buttons now work with keyboard navigation. Enhanced screen reader support with proper labels for order status indicators.

- [#6121](https://github.com/saleor/saleor-dashboard/pull/6121) [`2632bf0`](https://github.com/saleor/saleor-dashboard/commit/2632bf0741d87d3790481283d117fae9a6b8a26d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed error when bulk operations on large number of items (over 20) caused runtime error - for example selecting 100 items to be unassigned from collecton, caused page to crash. Now limit is set to 100

## 3.22.12

### Patch Changes

- [#6042](https://github.com/saleor/saleor-dashboard/pull/6042) [`e78b4a1`](https://github.com/saleor/saleor-dashboard/commit/e78b4a14b1ceb4282431300a6f06b30184f8e0f5) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Metadata filters will now omit `value` if none is provided for filters that are using `WHERE` API (Products, Orders, etc.). This way users can filter for metadata key existence instead of key:value pairs.

- [#6074](https://github.com/saleor/saleor-dashboard/pull/6074) [`2aa042d`](https://github.com/saleor/saleor-dashboard/commit/2aa042ddab5f26e8b11e0b73dc473ee0f2927638) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improve datagrid UI styling:
  - Add drag indicator icon to selected column headers
  - Change header icons (sorting arrows and grip) to black for better visibility
  - Add white background to row action sections
  - Add left border to row actions and column picker
  - Remove shadow from row action bar
  - Make backgrounds transparent where needed for cleaner appearance

- [#6065](https://github.com/saleor/saleor-dashboard/pull/6065) [`c1cb87f`](https://github.com/saleor/saleor-dashboard/commit/c1cb87fce895707756859afe668ca4e7804ec0ca) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Increase extension name display width in InstalledExtensionsList from 200px to 400px to improve readability for extensions with longer names

- [#6083](https://github.com/saleor/saleor-dashboard/pull/6083) [`fa7aab9`](https://github.com/saleor/saleor-dashboard/commit/fa7aab97244388967cbe77c7bea13d32002321cc) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Updated dependencies to fix security vulnerabilities in js-yaml (GHSA-mh29-5h37-fv8m, moderate severity) and glob (GHSA-5j98-mcp5-4vw2, high severity). Added pnpm overrides for defense-in-depth protection against these vulnerabilities.

- [#6042](https://github.com/saleor/saleor-dashboard/pull/6042) [`e78b4a1`](https://github.com/saleor/saleor-dashboard/commit/e78b4a14b1ceb4282431300a6f06b30184f8e0f5) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Metadata filter fields will now validate if `key` is provided. Previously users were able to enter data without `key` which resulted in an error. `value` is optional.

- [#6009](https://github.com/saleor/saleor-dashboard/pull/6009) [`f519aa3`](https://github.com/saleor/saleor-dashboard/commit/f519aa3f61f8a1d03c19fc3cd19a7f43e587d4cf) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Add metadata button to order line datagrid for quick access to line item metadata

- [#6066](https://github.com/saleor/saleor-dashboard/pull/6066) [`0c83a47`](https://github.com/saleor/saleor-dashboard/commit/0c83a477cc08cebdd9c2d473adade22165d16e6d) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Add order metadata dialog with Code icon button in order details page. Users can now view and edit order metadata (public and private) directly from the order page by clicking the new Code icon button in the top navigation bar next to the settings menu.

- [#6030](https://github.com/saleor/saleor-dashboard/pull/6030) [`ccc854d`](https://github.com/saleor/saleor-dashboard/commit/ccc854d9bdb81d17497c0c65e85317731c9047dd) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Add support for Translation extensions (popup only) to establish bi-directional communication to update form state.

- [#6079](https://github.com/saleor/saleor-dashboard/pull/6079) [`7834e01`](https://github.com/saleor/saleor-dashboard/commit/7834e01c6d3c5011dbcde7f78c33e020e1b1b417) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Update unfulfilled order card title and move fulfill button to toolbar for better UX

## 3.22.11

### Patch Changes

- [#6048](https://github.com/saleor/saleor-dashboard/pull/6048) [`6f099dd`](https://github.com/saleor/saleor-dashboard/commit/6f099ddc52c600a98fa6fbef55ff7691b3fbf1f1) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fixed broken sidebar app alert url to installed extension page

- [#6033](https://github.com/saleor/saleor-dashboard/pull/6033) [`b1a048a`](https://github.com/saleor/saleor-dashboard/commit/b1a048ab34fbae0b907dc8e86f82fac30c88017a) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Dropped support for node 18. Migrated npm to pnpm

## 3.22.10

### Patch Changes

- [#5992](https://github.com/saleor/saleor-dashboard/pull/5992) [`7465a3a`](https://github.com/saleor/saleor-dashboard/commit/7465a3a707f5100c4133b498913ab8f81fc7369d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added a new extension mount point: TRANSLATIONS_MORE_ACTIONS that will render app extension on translation pages

- [#6032](https://github.com/saleor/saleor-dashboard/pull/6032) [`ccdfdec`](https://github.com/saleor/saleor-dashboard/commit/ccdfdec1973adde8e1e4f7c633efdcbc618cefb4) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fix warehouse assignment modal: prevent duplicates and enable proper deselection. Previously, when selecting warehouses in the assignment modal, deselecting an option would still add it to the list, resulting in duplicate entries on submit.

- [#5990](https://github.com/saleor/saleor-dashboard/pull/5990) [`db8fc50`](https://github.com/saleor/saleor-dashboard/commit/db8fc508864b13702988dd4e3a209e6dedf57c67) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added new API for communication between App and Dashboard. Now Dashboard will send form state (only Product Update page) to opened app (only POPUP). App will be able to send form fields back to the Dashboard, which will update the form. See docs [todo]

## 3.22.9

### Patch Changes

- [#6016](https://github.com/saleor/saleor-dashboard/pull/6016) [`595e1ee`](https://github.com/saleor/saleor-dashboard/commit/595e1ee42de0ebe71da0bc7a7ab4b47057044269) Thanks [@xseignard](https://github.com/xseignard)! - Add email field on warehouse details page

- [#6015](https://github.com/saleor/saleor-dashboard/pull/6015) [`04b419a`](https://github.com/saleor/saleor-dashboard/commit/04b419af2c19bb50b5a8a25a170519a70d8aa007) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Switched to the new AppExtension fields introduced in 3.22 patch (mount -> mountName, target -> targetName, options -> settings). This does not introduce a functional change, but is a part of the larger extension logic overhaul.

## 3.22.8

### Patch Changes

- [#6019](https://github.com/saleor/saleor-dashboard/pull/6019) [`78c8d64`](https://github.com/saleor/saleor-dashboard/commit/78c8d64f592dcbd9c36788f38febb12c7bbb2550) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fix error with invalid extension manifest validation, cause by invalid permissions schema

## 3.22.7

### Patch Changes

- [#6011](https://github.com/saleor/saleor-dashboard/pull/6011) [`8aca1b7`](https://github.com/saleor/saleor-dashboard/commit/8aca1b775a8365f01c28d92e9a31b27b07940549) Thanks [@lkostrowski](https://github.com/lkostrowski)! - During app installation, Dashboard prevents installation in case errors occur. This mimics the behavior of API-side validation.

- [#6010](https://github.com/saleor/saleor-dashboard/pull/6010) [`73f1ab6`](https://github.com/saleor/saleor-dashboard/commit/73f1ab66e2229c99b366d71b6db104c766be6427) Thanks [@lkostrowski](https://github.com/lkostrowski)! - AppExtension validation on installation page now properly validates relative extension URL.

- [#6007](https://github.com/saleor/saleor-dashboard/pull/6007) [`abb3edc`](https://github.com/saleor/saleor-dashboard/commit/abb3edc8bc6c9b00f2ba54ab7f83f55f8033e351) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Add missing logic for handling product variant metadata when accessed from order line modal (on order details page).

## 3.22.6

### Patch Changes

- [#6002](https://github.com/saleor/saleor-dashboard/pull/6002) [`770e1b1`](https://github.com/saleor/saleor-dashboard/commit/770e1b1a5c621b00e7c8696009dfb6a8d13e6028) Thanks [@lkostrowski](https://github.com/lkostrowski)! - App <iframe>s now enable pop-ups (`"allow-popups"`) which means App can use native links to open new tab, instead using AppBridge action. In the nutshell `<a target="_blank"` is now working. It's still recommended to use `rel="noreferrer"` due to security reasons.

- [#6003](https://github.com/saleor/saleor-dashboard/pull/6003) [`727c049`](https://github.com/saleor/saleor-dashboard/commit/727c049ad39a91a8e1377426f1811ae21bbddefc) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed cmd/ctrl + click on Datagrid rows. Now they will properly open row in the new tab as expected

## 3.22.5

### Patch Changes

- [#5997](https://github.com/saleor/saleor-dashboard/pull/5997) [`0e45316`](https://github.com/saleor/saleor-dashboard/commit/0e453168b70f9c8bbebea8904df53ce9b7484abe) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added local-frontend validation of a subset of App Manifest fields during installation. Installing apps will be now more liberal, some errors initially thrown on the API level will be now warnings that don't block app installation.

- [#5987](https://github.com/saleor/saleor-dashboard/pull/5987) [`457fb84`](https://github.com/saleor/saleor-dashboard/commit/457fb8450daff51e23aff7cc5276f5565e93de18) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed redirection from Apps Widgets (app name) to app page.

- [#5999](https://github.com/saleor/saleor-dashboard/pull/5999) [`a1eec49`](https://github.com/saleor/saleor-dashboard/commit/a1eec4902e1e9849efa76b2a780126761c943e54) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Update Saleor logo on login page

- [#5901](https://github.com/saleor/saleor-dashboard/pull/5901) [`af290ca`](https://github.com/saleor/saleor-dashboard/commit/af290ca104bb65c90207d482e83c500aa72f7d8a) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improved handling of long reference attribute lists in the Product Create, the Product Edit, and the Page Details views:
  - Reference attributes (such as product references or page references) with more than 5 items now display a "Show more" button when collapsed and a "Show less" button when expanded
  - Users can toggle between collapsed view (showing first 5 items) and expanded view (showing all items)
  - Makes working with products and pages that have many reference attributes more manageable

## 3.22.4

### Patch Changes

- [#5980](https://github.com/saleor/saleor-dashboard/pull/5980) [`6b4219e`](https://github.com/saleor/saleor-dashboard/commit/6b4219e2706fdadbd674f45000e1929915e37762) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added another bunch of refactors around apps and extensions. Less code, no functional changes

- [#5980](https://github.com/saleor/saleor-dashboard/pull/5980) [`6b4219e`](https://github.com/saleor/saleor-dashboard/commit/6b4219e2706fdadbd674f45000e1929915e37762) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Remove batch of unused graphql operations. This is a cleanup only

- [#5980](https://github.com/saleor/saleor-dashboard/pull/5980) [`6b4219e`](https://github.com/saleor/saleor-dashboard/commit/6b4219e2706fdadbd674f45000e1929915e37762) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Remove Content Attributes from `All Products` column picker on product list page. These attributes were never showing values if chosen.

- [#5980](https://github.com/saleor/saleor-dashboard/pull/5980) [`6b4219e`](https://github.com/saleor/saleor-dashboard/commit/6b4219e2706fdadbd674f45000e1929915e37762) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Remove apps/ directory, which ends the refactor that moves apps/ to extensions/. This is not a functional change.

## 3.22.3

### Patch Changes

- [#5969](https://github.com/saleor/saleor-dashboard/pull/5969) [`7adf04b`](https://github.com/saleor/saleor-dashboard/commit/7adf04bcaa5ad193785f19d1637ce7a484231714) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Some dead code from src/apps was removed. This should not introduce any visible change and is only cleanup/refactor

- [#5970](https://github.com/saleor/saleor-dashboard/pull/5970) [`65025c2`](https://github.com/saleor/saleor-dashboard/commit/65025c2add2cab24a2b03b38298eb07d72f6bf99) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed another bunch of legacy apps/ code. This is only a refactor with no functional change

- [#5971](https://github.com/saleor/saleor-dashboard/pull/5971) [`6dedfec`](https://github.com/saleor/saleor-dashboard/commit/6dedfec6f55bfc1ba53bc7d8cb07066ed594f02c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Refactored another batch of apps/ directory - mainly moved components to extensions/. This is non-functional change

- [#5965](https://github.com/saleor/saleor-dashboard/pull/5965) [`f85daef`](https://github.com/saleor/saleor-dashboard/commit/f85daefa4c3218d49ae30dcdb8dde74c7aab71ec) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed copy for Ripples ripple

## 3.22.2

### Patch Changes

- [#5962](https://github.com/saleor/saleor-dashboard/pull/5962) [`62c8d59`](https://github.com/saleor/saleor-dashboard/commit/62c8d595952ae69c5edb2322df4676f87640c6c9) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Retrigger workflow & remove changeset tag

## 3.22.1

### Patch Changes

- [#5951](https://github.com/saleor/saleor-dashboard/pull/5951) [`7e2ac0a`](https://github.com/saleor/saleor-dashboard/commit/7e2ac0a54cab9dd0f29ac8cc94e2501cbc75c2ba) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed layout of Granted refund page. Transactions details box will no longer have overlayed text on top of each other and will instead add proper scrollbar on small viewport sizes. This page will now also switch to smaller sidebar sooner than other pages in order to show more details on smaller viewport sizes.

- [#5956](https://github.com/saleor/saleor-dashboard/pull/5956) [`99a4948`](https://github.com/saleor/saleor-dashboard/commit/99a4948c8d4d504ca44ed7890eb613b866d790d4) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Migrated sidebar icons to Lucide React for better consistency. Replaced custom SVG icons (Cloud, Graphql, Gift) with Lucide equivalents and refactored TerminalIcon to match Lucide conventions.

## 3.22.0

### Minor Changes

- [#5862](https://github.com/saleor/saleor-dashboard/pull/5862) [`241b9eb`](https://github.com/saleor/saleor-dashboard/commit/241b9eb75dcd0c9712ab5ac49db06d16ef30193b) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Narrow down reference attribute choices.

  Now you can narrow down reference attribute options by providing:
  - Product types for product and product variant references
  - Model types for model references

  If reference types are defined, then when specifying a value for a reference (product, product variant, or page view), only objects that match the allowed reference types will be available as selectable options.

- [#5172](https://github.com/saleor/saleor-dashboard/pull/5172) [`c665bb8`](https://github.com/saleor/saleor-dashboard/commit/c665bb827b22b31aa8e312075ea50dc3658f6d87) Thanks [@karola312](https://github.com/karola312)! - Comment from tests results will now be displayed for cloud-deployments CORE release PRs

- [#5653](https://github.com/saleor/saleor-dashboard/pull/5653) [`cf2c07a`](https://github.com/saleor/saleor-dashboard/commit/cf2c07ad7c28db296d22f86f1719d7c970f50f1b) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added now mounting points for app extensions. See [docs](https://docs.saleor.io/developer/extending/apps/extending-dashboard-with-apps).

  Mount point for product-details page now attached "productSlug" to the context

- [#5195](https://github.com/saleor/saleor-dashboard/pull/5195) [`c8661c5`](https://github.com/saleor/saleor-dashboard/commit/c8661c5d4f52ab25fdfd946d457044e9924d281c) Thanks [@karola312](https://github.com/karola312)! - Always add comment after tests to CORE release PR, even if previous job fails.

- [#5698](https://github.com/saleor/saleor-dashboard/pull/5698) [`ffc6c3c`](https://github.com/saleor/saleor-dashboard/commit/ffc6c3c2ad6864887115d53353f13279427bff6c) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Allow defining category and collection as a reference attribute

- [#5096](https://github.com/saleor/saleor-dashboard/pull/5096) [`8e91df3`](https://github.com/saleor/saleor-dashboard/commit/8e91df337bcb1b8c26e3aebacefb29c699831267) Thanks [@karola312](https://github.com/karola312)! - Do not open cloud deployment release PR after automation tests for CORE

- [#5170](https://github.com/saleor/saleor-dashboard/pull/5170) [`5da872a`](https://github.com/saleor/saleor-dashboard/commit/5da872afc1b9b972fd2551bd67fe665d8dab52d0) Thanks [@karola312](https://github.com/karola312)! - Tests results slack message now show detailed version of saleor

- [#5040](https://github.com/saleor/saleor-dashboard/pull/5040) [`08b447c`](https://github.com/saleor/saleor-dashboard/commit/08b447c4950ffdb135cd56c3b6a6987246a4ded3) Thanks [@karola312](https://github.com/karola312)! - Add checkout to workflow creating release PR in cloud deployments

- [#5854](https://github.com/saleor/saleor-dashboard/pull/5854) [`d90e986`](https://github.com/saleor/saleor-dashboard/commit/d90e986e277b16865978210ee9f1d84b64a71a9a) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added support for `SINGLE_REFERENCE` attribute types.

  When creating new attributes "Single reference" option can be now selected along with entity types (i.e. Product, Product variant, Model, etc.).

  Assigning values to `SINGLE_REFERENCE` works similar to `REFERENCE` attributes, except the UI allows to select only a single item.

- [#5061](https://github.com/saleor/saleor-dashboard/pull/5061) [`4a50cf9`](https://github.com/saleor/saleor-dashboard/commit/4a50cf9c6b169584c4ee6843250981372a4edd06) Thanks [@karola312](https://github.com/karola312)! - Create CORE release PR even if automation tests fail

- [#5048](https://github.com/saleor/saleor-dashboard/pull/5048) [`39671b7`](https://github.com/saleor/saleor-dashboard/commit/39671b7b928882222ec8fa7f48cf81d2d97adf3a) Thanks [@karola312](https://github.com/karola312)! - Release PRs in cloud deployments for CORE releases will be created even if tests fail

- [#5792](https://github.com/saleor/saleor-dashboard/pull/5792) [`fbbb49d`](https://github.com/saleor/saleor-dashboard/commit/fbbb49d003e47666f6ba74fe69679e58136c7b5c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added Refund Reasons. Now, this feature can be configured in settings, after that refund (manual and grant) will require a static list of refund reasons that are also configurable. [See announcement post](todo)

### Patch Changes

- [#5523](https://github.com/saleor/saleor-dashboard/pull/5523) [`9ac320a`](https://github.com/saleor/saleor-dashboard/commit/9ac320a14a98fbff753b71c6d1e0d7495e5c472a) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now apply specific variants to Vouchers, alongside products, collections and categories. This means variants are now assignable in Voucher edit and create forms.

- [#5601](https://github.com/saleor/saleor-dashboard/pull/5601) [`0664dbc`](https://github.com/saleor/saleor-dashboard/commit/0664dbce8097156796b20295e1a63d9a332c33e1) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now return&replace flow has a transaction selector. This means whenever using grant refund, you need to select desired transaction.

- [#5739](https://github.com/saleor/saleor-dashboard/pull/5739) [`6637b0b`](https://github.com/saleor/saleor-dashboard/commit/6637b0bc018488c9677ddfe7259ebb89962b437e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed a bug when user tried to use redirect from legacy routes (e.g. /pages -> /models) subpaths were not preserved. Now when user navigates to a deeply nested path, e.g. `/pages/<id>` they'll be redirected to `/models/<id>`.

- [#5823](https://github.com/saleor/saleor-dashboard/pull/5823) [`c203014`](https://github.com/saleor/saleor-dashboard/commit/c203014da49aec0deb8bcfccf6eb0eb8701b3171) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improve order refund UI for orders that uses Payments API. After this change `Automatic Refund` will be avaiable when `Refund products` option is selected. Miscellaneous refund will require providing `Manual Amount` as this is what Saleor API requires.

- [#5606](https://github.com/saleor/saleor-dashboard/pull/5606) [`f78e6d9`](https://github.com/saleor/saleor-dashboard/commit/f78e6d92fab5b175fa87546a234948c935be338a) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated custom app views to use refreshed look (new UI components)

- [#5572](https://github.com/saleor/saleor-dashboard/pull/5572) [`fc75f66`](https://github.com/saleor/saleor-dashboard/commit/fc75f66ddbbe4c733cfa13d68d1d2ad3078b681c) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Setting unsed and false values for the boolean attributes are displaying properly.

- [#5881](https://github.com/saleor/saleor-dashboard/pull/5881) [`cee2ff1`](https://github.com/saleor/saleor-dashboard/commit/cee2ff1abd18c7e1ff7048fcf4c409d7766ac514) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Removed demo mode code.

- [#5833](https://github.com/saleor/saleor-dashboard/pull/5833) [`d7351ac`](https://github.com/saleor/saleor-dashboard/commit/d7351ac5f9d2fb108ca0971c9d3f0af247cfdd34) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Voucher detail page: fixed how we calculate minimal requirements state. After this change we won't take selected channel into consideration for checking if requirement is `minimal order value` - instead we will use channel listing `minSpent` amount. Thanks to that UI should now properly display requirement.

- [#5522](https://github.com/saleor/saleor-dashboard/pull/5522) [`92ef408`](https://github.com/saleor/saleor-dashboard/commit/92ef408b68db9f23d26a1e23f129c3c5f74d6a31) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added new Extension install page at `/extensions/install`, it's meant to replace current App install page in upcoming releases.

- [#5558](https://github.com/saleor/saleor-dashboard/pull/5558) [`e2355cf`](https://github.com/saleor/saleor-dashboard/commit/e2355cfabd78680f9bbd3fb47fe4b1e9938ab577) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see a loading animation when you click "Finalize" when finalizing a draft order. It prevents from submitting the form more than once.

- [#5737](https://github.com/saleor/saleor-dashboard/pull/5737) [`a92fdd4`](https://github.com/saleor/saleor-dashboard/commit/a92fdd459f114795a5589841d2eb2129f6f23c6c) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Improved UI for translations. Now pickers are refreshed and languages are cached locally, so recent languages are on top of the picker. Additionally translatable entities like products or categories have contextual link/button that redirects to translations

- [#5937](https://github.com/saleor/saleor-dashboard/pull/5937) [`bd3d8e3`](https://github.com/saleor/saleor-dashboard/commit/bd3d8e3c51659ae50f7546dfe771560778de78c7) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Removed "Plugins and Webhook Events have been moved to the "Extensions" page" message on configuration page

- [#5491](https://github.com/saleor/saleor-dashboard/pull/5491) [`641af14`](https://github.com/saleor/saleor-dashboard/commit/641af143aa25e28165feed13624ccc460aef12ab) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Webhooks in app details section now are sorted based on which attempt is latest

- [#5381](https://github.com/saleor/saleor-dashboard/pull/5381) [`1743872`](https://github.com/saleor/saleor-dashboard/commit/174387200d0b9fef072d7239c7e65790edeb6173) Thanks [@poulch](https://github.com/poulch)! - Opening item in new tab using cmd key on datagrid now takes into account mounting point

- [#5847](https://github.com/saleor/saleor-dashboard/pull/5847) [`0b28def`](https://github.com/saleor/saleor-dashboard/commit/0b28defd926e41da4cb7d8949267780412d4d55e) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fixed null safety issues in OrderPayment component when handling gift card amounts and improved variable naming consistency. This prevents potential runtime errors when order data is not fully loaded.

- [#5534](https://github.com/saleor/saleor-dashboard/pull/5534) [`14e7ee1`](https://github.com/saleor/saleor-dashboard/commit/14e7ee13d02df9ae4b153d507016979b2e6dcd78) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Adding new tile to the home about upcoming live update

- [#5648](https://github.com/saleor/saleor-dashboard/pull/5648) [`8f7a493`](https://github.com/saleor/saleor-dashboard/commit/8f7a4935d84e578c4a960575f25f4ba9ef0fd2f1) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - New app mounting points are available:
  - Category list under `Create category` button
  - Category list under additional actions (cog icon)
  - Category details under additional actions (cog icon)
  - Collection list under `Create collection` button
  - Collection list under additional actions (cog icon)
  - Collection details under additional actions (cog icon)
  - Gift card list under `Issue card` button
  - Gift card list under additional actions (cog icon)
  - Gift card details under additional actions (cog icon)
  - Draft order list under `Create order` button
  - Draft order list under additional actions (cog icon)
  - Draft order details under additional actions (cog icon)
  - Promotions list under `Create discount` button
  - Promotions list under additional actions (cog icon)
  - Promotions details under additional actions (cog icon)
  - Voucher list under `Create voucher` button
  - Voucher list under additional actions (cog icon)
  - Voucher details under additional actions (cog icon)
  - Model list under `Create model` button
  - Model list under additional actions (cog icon)
  - Model details under additional actions (cog icon)
  - Model type list under `Create model type` button
  - Model type list under additional actions (cog icon)
  - Model type details under additional actions (cog icon)
  - Structure list under `Create structure` button
  - Structure list under additional actions (cog icon)
  - Structure details under additional actions (cog icon)

- [#5942](https://github.com/saleor/saleor-dashboard/pull/5942) [`9acc950`](https://github.com/saleor/saleor-dashboard/commit/9acc9508000b6f67c14558e6a63fb4c89a6a4ad7) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Ripples copy are improved (grammar)

- [#5327](https://github.com/saleor/saleor-dashboard/pull/5327) [`d01a207`](https://github.com/saleor/saleor-dashboard/commit/d01a2077fcbb1c3969b1558c1dc7a32d430e9b89) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now you can re-order products within the collection.

- [#5908](https://github.com/saleor/saleor-dashboard/pull/5908) [`d0f5095`](https://github.com/saleor/saleor-dashboard/commit/d0f509524fcb5f6dfa06164522a5aeb97773a68d) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed "extensions" flag that was showing new unified UI for all extension types (apps, plugins, webhooks). The flag was always enable for a while, but after this change, it will not be possible to revert to the old view

- [#5518](https://github.com/saleor/saleor-dashboard/pull/5518) [`e7f1c4c`](https://github.com/saleor/saleor-dashboard/commit/e7f1c4caef08c43d55421e7c8c71922af4bc90de) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Some false-positive errors are no longer reported to Sentry.

- [#5366](https://github.com/saleor/saleor-dashboard/pull/5366) [`8694fb7`](https://github.com/saleor/saleor-dashboard/commit/8694fb70418f2f7a4f481555809ee70ef8886506) Thanks [@poulch](https://github.com/poulch)! - Order transaction list now displays the name of a transaction

- [#5590](https://github.com/saleor/saleor-dashboard/pull/5590) [`a2e4a6b`](https://github.com/saleor/saleor-dashboard/commit/a2e4a6bebbea635fdc6a03d65eb78da740bee3e2) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see radio group with updated UI in channel allocation

- [#5654](https://github.com/saleor/saleor-dashboard/pull/5654) [`56bb3c8`](https://github.com/saleor/saleor-dashboard/commit/56bb3c8b247bd7bf8b9fa01563ff5faf5667c58e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed navigation in Saleor Apps causing polluted browser's window history, now navigating to another page adds a single entry in history stack.

- [#5807](https://github.com/saleor/saleor-dashboard/pull/5807) [`b7e10f7`](https://github.com/saleor/saleor-dashboard/commit/b7e10f77e85fe941a8b59f17b5bb2e0aff079799) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fix links to old Saleor docs

- [#5573](https://github.com/saleor/saleor-dashboard/pull/5573) [`92f8383`](https://github.com/saleor/saleor-dashboard/commit/92f83830f5de1dd610d6310bce77385fa9b289f6) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see updated radio buttons in warehouse edit view.

- [#5600](https://github.com/saleor/saleor-dashboard/pull/5600) [`2d841f0`](https://github.com/saleor/saleor-dashboard/commit/2d841f04514ba8352742312861f7afcc802a3901) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Improved error messages when installing extension from URL.
  Error messages will now point to Saleor Docs and display error code from GraphQL response

- [#5526](https://github.com/saleor/saleor-dashboard/pull/5526) [`b2acd12`](https://github.com/saleor/saleor-dashboard/commit/b2acd121325cd9c9a1c3d937260c3f64dc93de9a) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Now you can see an updated label for gift card list in customer details - it now clearly states that the list shows gift cards that have been used by the customer, avoiding the confusion.

- [#5516](https://github.com/saleor/saleor-dashboard/pull/5516) [`5a11423`](https://github.com/saleor/saleor-dashboard/commit/5a114237d8f6e3af109de49b0f452836baed8c2a) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Warehouse and tracking number in fulfilled order section are now displayed in two separate lines improving readability.

- [#5822](https://github.com/saleor/saleor-dashboard/pull/5822) [`9520c2f`](https://github.com/saleor/saleor-dashboard/commit/9520c2fd7748c55068d98aa41871aaf0557e3b28) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Hide voucher usage limit and usage count on voucher details page when voucher doesn't have limit set.

- [#5562](https://github.com/saleor/saleor-dashboard/pull/5562) [`dce09da`](https://github.com/saleor/saleor-dashboard/commit/dce09dae4b2876bbd483373f22e4e266e87a620e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added views for managing custom extensions (aka custom apps) to `/extensions` route:
  - `/extensions/custom/<id>` - details view
  - `/extensions/custom/<id>/webhook` - webhook create view
  - `/extensions/custom/<id>/webhook/<webhook_id>` - webhook edit view

- [#5370](https://github.com/saleor/saleor-dashboard/pull/5370) [`c0a78f7`](https://github.com/saleor/saleor-dashboard/commit/c0a78f790f92a0f6425ec065dd0b30734a6b6953) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now you can see pageviews in the posthog.

- [#5888](https://github.com/saleor/saleor-dashboard/pull/5888) [`414a2ec`](https://github.com/saleor/saleor-dashboard/commit/414a2ec5e7beec40846b3a635e70a23c54adb5b7) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added "ripples" indicating new features added to the dashboard, directly for staff users

- [#5643](https://github.com/saleor/saleor-dashboard/pull/5643) [`9aa0a69`](https://github.com/saleor/saleor-dashboard/commit/9aa0a696ee48b348e1832e7fbe30fb3a4d5ae42b) Thanks [@witoszekdev](https://github.com/witoszekdev)! - When creating new channels, Transaction flow will be selected as default for "mark as paid" strategy.

- [#5719](https://github.com/saleor/saleor-dashboard/pull/5719) [`e87f5e0`](https://github.com/saleor/saleor-dashboard/commit/e87f5e0857ee97a8771c3c727256194ae9d7329f) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated draggable attribute value list design:
  - it now uses `@dnd-kit` library instead of `react-sortable-hoc`
  - it uses horizontal layout instead of vertical to minimize space usage
  - reference attribute values on the list now are clickable and point to a page with referenced object details.

- [#5553](https://github.com/saleor/saleor-dashboard/pull/5553) [`7af826e`](https://github.com/saleor/saleor-dashboard/commit/7af826e3cb58390b8bb1ab62d1579c141b3c1520) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added new "Add Custom Extension" view (`/extensions/custom/add`) for creating custom apps (type: `LOCAL`) that's meant to replace configuration page in Webhook & Events

- [#5907](https://github.com/saleor/saleor-dashboard/pull/5907) [`f940531`](https://github.com/saleor/saleor-dashboard/commit/f94053188aa834f9b7fa1daaeb3bf6c022fe9393) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed "discount rules" feature flag, that was enabled for quite a long time. Now reverting this feature is not possible

- [#5914](https://github.com/saleor/saleor-dashboard/pull/5914) [`ac446a7`](https://github.com/saleor/saleor-dashboard/commit/ac446a77796c757f52e0dde48b38f5a0fb3f33c8) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added link to Model type (previously Page type) on the Model details page.

- [#5542](https://github.com/saleor/saleor-dashboard/pull/5542) [`e9c7c58`](https://github.com/saleor/saleor-dashboard/commit/e9c7c58b2e48d76f8ea6cf57bd7dc67681efeed4) Thanks [@poulch](https://github.com/poulch)! - Plugin details now display pill next to each channel to show whenever plugin is active or not in a given channel

- [#5561](https://github.com/saleor/saleor-dashboard/pull/5561) [`4f00787`](https://github.com/saleor/saleor-dashboard/commit/4f007878f248748b52b862e4feb1aea07e2e1155) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see the unified look and behavior of pagination action buttons across all list views, including products, customers, orders, and other sections.

- [#5846](https://github.com/saleor/saleor-dashboard/pull/5846) [`3df3c9f`](https://github.com/saleor/saleor-dashboard/commit/3df3c9f5719a9f7ada12ea89c52c32800450beab) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Migrate Saleor docs links to one file

- [#5559](https://github.com/saleor/saleor-dashboard/pull/5559) [`97ae393`](https://github.com/saleor/saleor-dashboard/commit/97ae393f030131ca9d0a4efed7e40a815d714ccd) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now successfully save transaction refunds as drafts when using the latest version of Saleor Core.

- [#5582](https://github.com/saleor/saleor-dashboard/pull/5582) [`f2a4105`](https://github.com/saleor/saleor-dashboard/commit/f2a410518d0e4301bb48e55f16ca5493751c5caf) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now create webhook button works properly, leading you to the form"

- [#5799](https://github.com/saleor/saleor-dashboard/pull/5799) [`7011033`](https://github.com/saleor/saleor-dashboard/commit/701103328e69cd720f0a30e6ef0ce8d0a0178693) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed `AppWidgets` breaking back-navigation . Now users can normally use browser navigation without page crashing.

- [#5543](https://github.com/saleor/saleor-dashboard/pull/5543) [`21fc883`](https://github.com/saleor/saleor-dashboard/commit/21fc8839f12a4f3934ffa735dac5bd027f53f983) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now navigating to the installed extension, shows the list instantly, this means list is being cached while fetching happens in the background.

- [#5646](https://github.com/saleor/saleor-dashboard/pull/5646) [`cdc2bda`](https://github.com/saleor/saleor-dashboard/commit/cdc2bdad018fdd2fd90530d80b3c52a392c01a03) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Change how dashboard fetches GraphQL schema. After this change GraphQL schema is fetched from Saleor repository instead of Saleor API. If you wants the old behavior use `npm run fetch-local-schema`.

- [#5689](https://github.com/saleor/saleor-dashboard/pull/5689) [`1c20dd8`](https://github.com/saleor/saleor-dashboard/commit/1c20dd8a1f95101bd5b59d4b563a74b700c49edf) Thanks [@NyanKiyoshi](https://github.com/NyanKiyoshi)! - fix: typo in image upload error message

- [#5584](https://github.com/saleor/saleor-dashboard/pull/5584) [`6f4d330`](https://github.com/saleor/saleor-dashboard/commit/6f4d330e0353b386fb794b0a80ba17f3e4c257d5) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see updated checkboxes and toggle component in attribute edit form.

- [#5371](https://github.com/saleor/saleor-dashboard/pull/5371) [`0e3109c`](https://github.com/saleor/saleor-dashboard/commit/0e3109cb1c0fc0a0617727213745aa2b11aef2a0) Thanks [@poulch](https://github.com/poulch)! - You can now edit note in order details. Notes in order details now show id of note, id of related note and type of note "added" or "updated"

- [#5574](https://github.com/saleor/saleor-dashboard/pull/5574) [`38ead73`](https://github.com/saleor/saleor-dashboard/commit/38ead736fd5379772e1f52b8afedd3b37f7c702d) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now order-relaed buttons for refund, capture, mark as paid, adding products and fulfill are aligned with the others.

- [#5533](https://github.com/saleor/saleor-dashboard/pull/5533) [`d84d9e6`](https://github.com/saleor/saleor-dashboard/commit/d84d9e6b4b9609088077846ecf01ed8c49bd2fe5) Thanks [@michalina-graczyk](https://github.com/michalina-graczyk)! - Remove testMo from workflows and add CTRF report

- [#5702](https://github.com/saleor/saleor-dashboard/pull/5702) [`e436f79`](https://github.com/saleor/saleor-dashboard/commit/e436f79e15ad875a6994b887d4a4fce35b314190) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Products list can now be filtered based on Product's attribute value, when the attribute's `inputType` is `REFERENCE`.
  Users will be able to search through all possible values (e.g. Products, Product variants, Pages) using input with search.
  Previously REFERENCE attributes couldn't be selected for filtering products.

- [#5778](https://github.com/saleor/saleor-dashboard/pull/5778) [`94ab61d`](https://github.com/saleor/saleor-dashboard/commit/94ab61df39df68475961636fd5bf53aae36f1557) Thanks [@lkostrowski](https://github.com/lkostrowski)! - React was upgraded from 17 to 18

- [#5378](https://github.com/saleor/saleor-dashboard/pull/5378) [`8032935`](https://github.com/saleor/saleor-dashboard/commit/8032935af4bb022cffad420baf4f43c683786d9a) Thanks [@poulch](https://github.com/poulch)! - You can now open datagrid list item in new tab using cmd/ctrl button

- [#5527](https://github.com/saleor/saleor-dashboard/pull/5527) [`cc48fe4`](https://github.com/saleor/saleor-dashboard/commit/cc48fe48b1152e1a55e0d8c21dc4b023a0b72800) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now filter customers in customers list by metadata.

- [#5593](https://github.com/saleor/saleor-dashboard/pull/5593) [`b6970f7`](https://github.com/saleor/saleor-dashboard/commit/b6970f7f0246fd1acfe3c61b76afc5e50bcce3f5) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see udpated UI components in product type details view.

- [#5884](https://github.com/saleor/saleor-dashboard/pull/5884) [`03e02aa`](https://github.com/saleor/saleor-dashboard/commit/03e02aae341386f63d08c290a6462901189fb2ab) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Order details page now uses different link for "View orders" link for signed-in customers. Previously we displayed all orders made using that customer's email address. Now we will show only orders made when the user was signed-in.

- [#5610](https://github.com/saleor/saleor-dashboard/pull/5610) [`c09991c`](https://github.com/saleor/saleor-dashboard/commit/c09991c1d40933c0fbeba141448a14266d26f5dd) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Updated plugin extension details page to use fresh look (new macaw-ui components). Added text when plugin has no configuration.

- [#5634](https://github.com/saleor/saleor-dashboard/pull/5634) [`2411628`](https://github.com/saleor/saleor-dashboard/commit/24116282e4796bd080904e8be1c4d35db06beb70) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fixed create button extensions on Customers, Products, and Orders lists. Apps can now add custom actions alongside the main action (e.g., creating an order) when mounted as extensions.

- [#5603](https://github.com/saleor/saleor-dashboard/pull/5603) [`2dd687d`](https://github.com/saleor/saleor-dashboard/commit/2dd687d2e9dc84142a1bc25cc30dd1e77b377b46) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now the warning when edditing permissions for the app is more readable in the dark mode"

- [#5650](https://github.com/saleor/saleor-dashboard/pull/5650) [`e45abf9`](https://github.com/saleor/saleor-dashboard/commit/e45abf98b3a8c106b623ade8f30e95644f87d5db) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Changed how dashboard fetches app extensions. After this change user without `MANAGE_APPS` permission will see app extensions.

- [#5589](https://github.com/saleor/saleor-dashboard/pull/5589) [`35a8c3b`](https://github.com/saleor/saleor-dashboard/commit/35a8c3b46270d90e0737aa03d425551fa1c37b8e) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now references to "content" translation referencing to model.

- [#5385](https://github.com/saleor/saleor-dashboard/pull/5385) [`ad7c179`](https://github.com/saleor/saleor-dashboard/commit/ad7c17975bd94cc65df59317a909390b11213552) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now product links on the collection points to the correct url.

- [#5579](https://github.com/saleor/saleor-dashboard/pull/5579) [`d24deb8`](https://github.com/saleor/saleor-dashboard/commit/d24deb86b58c92d214b918539fcd629260aae29b) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see updated buttons, inputs and checkboxes in fulfillment refund view

- [#5546](https://github.com/saleor/saleor-dashboard/pull/5546) [`ac41590`](https://github.com/saleor/saleor-dashboard/commit/ac41590048f9d8b37e402c61e81b46efbbd7bb1c) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added "Not found" page when navigating to non-existing route in `/extensions/*`. Previously a blank page was displayed.

- [#5909](https://github.com/saleor/saleor-dashboard/pull/5909) [`89d4881`](https://github.com/saleor/saleor-dashboard/commit/89d488136a5ca4b74690f1448f9977d232093d08) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed "app alerts" feature flag. It was enabled for a while, but now it will not be possible to revert this feature.

- [#5608](https://github.com/saleor/saleor-dashboard/pull/5608) [`eee64c7`](https://github.com/saleor/saleor-dashboard/commit/eee64c7e90c2c44c1add701ae50b30176b4b2e33) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now model types view was migrated to the the same layout as on the other pages.

- [#5576](https://github.com/saleor/saleor-dashboard/pull/5576) [`dacfa49`](https://github.com/saleor/saleor-dashboard/commit/dacfa49fec9d8ffa2dda116b3589b6732f8ffad6) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now the action that runs on release no longer fails due to fetching recent version.

- [#5617](https://github.com/saleor/saleor-dashboard/pull/5617) [`8d71b60`](https://github.com/saleor/saleor-dashboard/commit/8d71b609b82c01493602927aa865b22482530d67) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added success indicator when token / headers in "Create token" modal in custom app details page are successfully copied to clipboard

- [#5821](https://github.com/saleor/saleor-dashboard/pull/5821) [`f21defe`](https://github.com/saleor/saleor-dashboard/commit/f21defe5fdcb068a93bcc372f05cf0d9983ff203) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Improved stock section when editing product variant. After this change `Assign Warehouse` button will open modal with warehouse select instead of opening dropdown with the list.

- [#5376](https://github.com/saleor/saleor-dashboard/pull/5376) [`6e46436`](https://github.com/saleor/saleor-dashboard/commit/6e464360f0e30af90ea9a2d60f699f64fc319df7) Thanks [@poulch](https://github.com/poulch)! - After creating a new collection, you should see a list of assigned channels

- [#5834](https://github.com/saleor/saleor-dashboard/pull/5834) [`1e0a3f6`](https://github.com/saleor/saleor-dashboard/commit/1e0a3f6a953c5ec89c9695b187d26c7037b6d68e) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Unify Category organization options for product create and update. After this change all comboboxes will use the same `parent / children` pattern of displaying options

- [#5373](https://github.com/saleor/saleor-dashboard/pull/5373) [`1b8d964`](https://github.com/saleor/saleor-dashboard/commit/1b8d9641af219a1d863817236a6ac7ef3e4d2283) Thanks [@poulch](https://github.com/poulch)! - Modals in the Dashboard are now aligned, all have the same max height. Loading items on scroll works when the dialog is displayed in large screen.

- [#5819](https://github.com/saleor/saleor-dashboard/pull/5819) [`25a3fb1`](https://github.com/saleor/saleor-dashboard/commit/25a3fb1a2e08b7b69af0e22311b5893465b442af) Thanks [@IKarbowiak](https://github.com/IKarbowiak)! - Improved order fulfillment cancel dialog: in case the fulfillment is in waiting for approval state, providing a warehouse will be no longer required.

- [#5759](https://github.com/saleor/saleor-dashboard/pull/5759) [`d7b994b`](https://github.com/saleor/saleor-dashboard/commit/d7b994b5c4941228526da2c21e8cf5c24dc8e9f7) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Remove `Preview` chips from channel configuration form for settings:
  - `Use Transaction flow when marking order as paid`
  - `Allow unpaid orders`
  - `Authorize transactions instead of charging`

- [#5636](https://github.com/saleor/saleor-dashboard/pull/5636) [`4b3934c`](https://github.com/saleor/saleor-dashboard/commit/4b3934cc4d1765c851ee775b80a5597423337103) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed exception that happened when voucher details page was opened / refreshed with modal open for selecting collections and variants. Now page loads correctly.

- [#5654](https://github.com/saleor/saleor-dashboard/pull/5654) [`56bb3c8`](https://github.com/saleor/saleor-dashboard/commit/56bb3c8b247bd7bf8b9fa01563ff5faf5667c58e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added Back button when viewing Extension (App) details page.

- [#5719](https://github.com/saleor/saleor-dashboard/pull/5719) [`e87f5e0`](https://github.com/saleor/saleor-dashboard/commit/e87f5e0857ee97a8771c3c727256194ae9d7329f) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Changed Product Variant details URL from `/products/<productId>/variant/<variantId>` to `/products/variant/<variantId`.

  Old URL will still work and redirect to new one for backwards compatibility, it will be removed in next minor release.

- [#5569](https://github.com/saleor/saleor-dashboard/pull/5569) [`6df03a0`](https://github.com/saleor/saleor-dashboard/commit/6df03a0adab679bcf36a0dcc81a56d63735d991f) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Moved Extensions installed page URL from `/extensions` to `/extensions/installed`

- [#5471](https://github.com/saleor/saleor-dashboard/pull/5471) [`0727bd0`](https://github.com/saleor/saleor-dashboard/commit/0727bd0e473a7fc1dec1718c5620043ab7b4227e) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Login page now doesn't reload after submitting the login form. This means that email and password input remain filled after unsuccessful login attempt.

- [#5598](https://github.com/saleor/saleor-dashboard/pull/5598) [`4439a36`](https://github.com/saleor/saleor-dashboard/commit/4439a3665143b57cef18b1469f311743bbf39c6a) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see channel name in fulfillments lists

- [#5877](https://github.com/saleor/saleor-dashboard/pull/5877) [`1c8db15`](https://github.com/saleor/saleor-dashboard/commit/1c8db1560c5a78def49f345e17e0824048c18783) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Feature flag "improved_refunds" is deleted, only new UI is available now

- [#5551](https://github.com/saleor/saleor-dashboard/pull/5551) [`f9921ff`](https://github.com/saleor/saleor-dashboard/commit/f9921fffcca87bfd8ba055fc1e2cc18ae7472ab1) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now you can use download links within the applications.

- [#5566](https://github.com/saleor/saleor-dashboard/pull/5566) [`6616ab4`](https://github.com/saleor/saleor-dashboard/commit/6616ab4fa9ed8812897aea72864db91192857e0f) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Moved app related views from `/apps/` to `/extensions/app/...`

- [#5872](https://github.com/saleor/saleor-dashboard/pull/5872) [`f8b0942`](https://github.com/saleor/saleor-dashboard/commit/f8b0942e8e27893370e9f1dfdf223688d81a1a5e) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Remove `Preview` status from:
  - Channel settings - channel allocation strategy section
  - Customer details - gift cards section
  - Product variant details - checkout limits section
  - Product type details - gift card type
  - Tax settings
  - Warehouse settings - pickup section

- [#5567](https://github.com/saleor/saleor-dashboard/pull/5567) [`db3bc09`](https://github.com/saleor/saleor-dashboard/commit/db3bc092d69d1c4d76c299210ef9ff9db2a59641) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added new onboarding step when "Extensions" feature flag is enabled: "Discover extension capabilities" that shows users the new installed extensions page.
  It will be marked as uncompleted even if user previously completed "View webhooks" step.

- [#5632](https://github.com/saleor/saleor-dashboard/pull/5632) [`5d95764`](https://github.com/saleor/saleor-dashboard/commit/5d95764878d9568c275555ba5243246ba3d7c264) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed Pills color not updating after rerender (previously for example when changing plugin from active to inactive color didn't change from red to green).

- [#5587](https://github.com/saleor/saleor-dashboard/pull/5587) [`5ae3088`](https://github.com/saleor/saleor-dashboard/commit/5ae30882ef821d8b24b0eaaf33527697c9243462) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Released changes to Extensions previously behind dev feature flag:
  - **Unified "Installed Extensions" view**: Apps, plugins and custom apps (aka "local" apps) are now listed together on a single "Installed Extensions" page.
  - **Plugins in "Explore Extensions"**: Legacy plugins are now discoverable in the "Explore Extensions" section.
  - **Redesigned "Add Custom App" Workflow**: Creating custom apps is now a multi-step process, starting with name and permissions, followed by webhook and token configuration.
  - **Streamlined "Install from Manifest"**: Providing a manifest URL and accepting app permissions are now combined into a single page.
  - **Improved error handling**: Error messages now include direct links to Saleor Documentation for easier troubleshooting.
  - **Removed old views**: Separate list views for plugins and custom apps have been removed.

- [#5511](https://github.com/saleor/saleor-dashboard/pull/5511) [`3cd92e1`](https://github.com/saleor/saleor-dashboard/commit/3cd92e13050e320edcb65bbc9df94791e3f4320d) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - The library used in variant edit page to change variant order has been changed.
  This means that grabbed variant no longer sticks to the cursor after mouse button has been lifted.

- [#5538](https://github.com/saleor/saleor-dashboard/pull/5538) [`d643828`](https://github.com/saleor/saleor-dashboard/commit/d643828bf08c37e5e901753384580581984df4e1) Thanks [@JannikZed](https://github.com/JannikZed)! - making the DevModePanel use the generic getApiUrl as well to allow the dynamic update in docker containers

- [#5684](https://github.com/saleor/saleor-dashboard/pull/5684) [`f7ef6b8`](https://github.com/saleor/saleor-dashboard/commit/f7ef6b8d02c2331657141f55e0ae5b34abb5b207) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Remove plugin replacements for deprecated plugins. Deprecated plugins are not visible in appstore anymore.

- [#5578](https://github.com/saleor/saleor-dashboard/pull/5578) [`957d7ea`](https://github.com/saleor/saleor-dashboard/commit/957d7ea33d63b9c0f780d309e83f7e0915c101d4) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now orders becomes fulfilment as category name within the sidebar.

- [#5591](https://github.com/saleor/saleor-dashboard/pull/5591) [`7d2d773`](https://github.com/saleor/saleor-dashboard/commit/7d2d773ad873c41c9416dbc0f69ea04d82c73030) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now it is possible to send the nullish value when editing dropdown attributes

- [#5568](https://github.com/saleor/saleor-dashboard/pull/5568) [`74e620d`](https://github.com/saleor/saleor-dashboard/commit/74e620de72a50ecc2cefecc3877d2c4ee2990573) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - You can now see updated buttons and icons in tables across Dashboard.

- [#5544](https://github.com/saleor/saleor-dashboard/pull/5544) [`9b342f1`](https://github.com/saleor/saleor-dashboard/commit/9b342f12cf14c38eef8e730e3613aa021846cca9) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now sidebar has new section "modeling" that reffers to "content" and "navigation".

- [#5537](https://github.com/saleor/saleor-dashboard/pull/5537) [`4e970c2`](https://github.com/saleor/saleor-dashboard/commit/4e970c266cb39a059655d41f0ac3d46f84bebf3f) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - Now community banner displays porperly in dark mode

- [#5457](https://github.com/saleor/saleor-dashboard/pull/5457) [`c63e150`](https://github.com/saleor/saleor-dashboard/commit/c63e1507790781271d471009bb84a038600f870f) Thanks [@poulch](https://github.com/poulch)! - You can now select specific products, collections aand categories during voucher creation

- [#5910](https://github.com/saleor/saleor-dashboard/pull/5910) [`4d2ce49`](https://github.com/saleor/saleor-dashboard/commit/4d2ce494158a579f61c64468ae8975fa3a36fbc2) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Removed new_filters flag. The new filters behavior was enabled for a while, so this flag only prevents reverting to the legacy behavior

- [#5739](https://github.com/saleor/saleor-dashboard/pull/5739) [`6637b0b`](https://github.com/saleor/saleor-dashboard/commit/6637b0bc018488c9677ddfe7259ebb89962b437e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Maintanance: Saleor Dashboard now uses ESLint v9 with flatconfig.

- [#5560](https://github.com/saleor/saleor-dashboard/pull/5560) [`80ec78d`](https://github.com/saleor/saleor-dashboard/commit/80ec78d98aea3c5bf04db4c603c03c798afef414) Thanks [@karola312](https://github.com/karola312)! - Test reports are send on slack in message

- [#5600](https://github.com/saleor/saleor-dashboard/pull/5600) [`2d841f0`](https://github.com/saleor/saleor-dashboard/commit/2d841f04514ba8352742312861f7afcc802a3901) Thanks [@witoszekdev](https://github.com/witoszekdev)! - When installing extension from URL (e.g. by clicking "Install" on Explore Extensions), `manifestUrl` input will no longer be displayed

- [#5529](https://github.com/saleor/saleor-dashboard/pull/5529) [`ba82908`](https://github.com/saleor/saleor-dashboard/commit/ba829086e04c726d8968edac00d55b54186acdbc) Thanks [@poulch](https://github.com/poulch)! - You can now see new installed extensions page with list of all installd apps and search above

- [#5613](https://github.com/saleor/saleor-dashboard/pull/5613) [`7d04c19`](https://github.com/saleor/saleor-dashboard/commit/7d04c19e3e4f213830fd48d0eb59034c4118cd04) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Improved search element across dashboard: now clicking on search icon or near the search border will focus the input.

- [#5797](https://github.com/saleor/saleor-dashboard/pull/5797) [`33fea4e`](https://github.com/saleor/saleor-dashboard/commit/33fea4e443e55d80be0273f2d310c7e4fd0ca0ff) Thanks [@mirekm](https://github.com/mirekm)! - Enhancement: Added new Command Menu actions:
  - Vouchers: Go to / Create
  - Promotions: Go to / Create
  - Customers: Go to / Create
  - Users & Staff: Go to / Invite
  - Extensions: Install from manifest, Go to installed, Explore marketplace
  - Webhooks: Create manually

- [#5670](https://github.com/saleor/saleor-dashboard/pull/5670) [`9ef0833`](https://github.com/saleor/saleor-dashboard/commit/9ef0833cd908c496f12a238179987655deb386ee) Thanks [@andrzejewsky](https://github.com/andrzejewsky)! - The overlap is no longer visible when using text editor.

- [#5565](https://github.com/saleor/saleor-dashboard/pull/5565) [`b19c6e1`](https://github.com/saleor/saleor-dashboard/commit/b19c6e10dae831f8bee76b96e5ce280fdfab327e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - View for managing plugins was added to `/extensions` route, it can be accessed by `/extensions/plugin/<id>` which is used in the list of installed extensions.

- [#5664](https://github.com/saleor/saleor-dashboard/pull/5664) [`8c27403`](https://github.com/saleor/saleor-dashboard/commit/8c27403f65a681a4189ef111231376c40bd20d24) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Product filters now include explicit "Attribute" search option to search for product attributes. Previously this feature was hidden by entering attribute name in the first input element, which made it hard to discover.

- [#5864](https://github.com/saleor/saleor-dashboard/pull/5864) [`13c3fa6`](https://github.com/saleor/saleor-dashboard/commit/13c3fa6bf3214eb74a292185a26d423b6bafc41d) Thanks [@krzysztofzuraw](https://github.com/krzysztofzuraw)! - Fix ProductCreatePage form showing "Leave without saving changes" dialog on successful submission.

  The form was incorrectly marking itself as dirty after successful submission, causing the exit dialog to appear even when the form was successfully saved. This change clears the dirty state when submission succeeds and removes the automatic dirty state setting in the useEffect hook.

- [#5305](https://github.com/saleor/saleor-dashboard/pull/5305) [`10fc24c`](https://github.com/saleor/saleor-dashboard/commit/10fc24cd820359ab07053ba119674d57d2515a72) Thanks [@poulch](https://github.com/poulch)! - Dashboard now sends source header to API, when ENABLED_SERVICE_NAME_HEADER=true. Requires core >=3.20.68.

- [#5730](https://github.com/saleor/saleor-dashboard/pull/5730) [`a8709e2`](https://github.com/saleor/saleor-dashboard/commit/a8709e248316a8d4e7d04d9f15404c23356c5671) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Added "Translate" button in Product page, it links to translations page for selected product. Language is taken from current Dashboard locale

- [#5160](https://github.com/saleor/saleor-dashboard/pull/5160) [`fe252cb`](https://github.com/saleor/saleor-dashboard/commit/fe252cbe63cf482b6d127987476c3b89747a5b22) Thanks [@Cloud11PL](https://github.com/Cloud11PL)! - Fix dockerfile build error caused by deleted file and bash script

- [#5940](https://github.com/saleor/saleor-dashboard/pull/5940) [`4915a19`](https://github.com/saleor/saleor-dashboard/commit/4915a194f9a5a7f79c67e589dd7f18b483b2a275) Thanks [@lkostrowski](https://github.com/lkostrowski)! - Fixed resolving Saleor absolute API URL. It was broken for some setups when extensions received a partial (incomplete) URL.

- [#5377](https://github.com/saleor/saleor-dashboard/pull/5377) [`b1af6f2`](https://github.com/saleor/saleor-dashboard/commit/b1af6f25deb975e72dcb3f05f0d5f9d44a5a4548) Thanks [@poulch](https://github.com/poulch)! - Activates list items on the welcome page no longer implies that they are clickable

- [#5557](https://github.com/saleor/saleor-dashboard/pull/5557) [`7cd7594`](https://github.com/saleor/saleor-dashboard/commit/7cd75942e9739639a693eedd783eee81bdac4f0e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Fixed Jest tests being flakey (randomly faling) due to not clearing fake timers

- [#5913](https://github.com/saleor/saleor-dashboard/pull/5913) [`becc31e`](https://github.com/saleor/saleor-dashboard/commit/becc31e7cd6d762077afd1bc50699e862bc00132) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Added "Model type" column to the Models list page.

- [#5644](https://github.com/saleor/saleor-dashboard/pull/5644) [`e525950`](https://github.com/saleor/saleor-dashboard/commit/e525950238f6846cee5f325842adad896e84e21e) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Renamed modeling related pages:
  - `/pages` -> `/models`
  - `/page-types` -> `/model-types`
  - `/navigation` -> `/structures`

- [#5791](https://github.com/saleor/saleor-dashboard/pull/5791) [`0fb5b71`](https://github.com/saleor/saleor-dashboard/commit/0fb5b7161e4b5fd249aea17c79eb4e2c9fff25e0) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Order list view now uses new `where` API for filtering. This means that additional new filter options were added:

  Payment filters:
  - `authorizeStatus` - Authorization status (replaces part of old paymentStatus)
  - `chargeStatus` - Charge status (replaces part of old paymentStatus)
  - `totalGross` - Total gross amount with range support
  - `totalNet` - Total net amount with range support
  - `transactions.transactionsPaymentType` - Payment type used in transactions
  - `transactions.transactionsCardBrand` - Card brand used in transactions

  Order content filters:
  - `hasInvoices` - Boolean filter for orders with invoices
  - `hasFulfillments` - Boolean filter for orders with fulfillments
  - `invoices.createdAt` - Invoice creation date with datetime range
  - `number` - Order number (exact match or range)
  - `linesCount` - Number of order lines (exact or range)
  - `checkoutId` - Checkout ID (exact match)
  - `voucherCode` - Voucher code used
  - `fulfilments.warehouse` - Warehouse from which fulfillment was made

  Customer details filters:
  - `userEmail` - Customer email (more specific than old customer)
  - `billingPhoneNumber` - Billing phone number
  - `billingCountry` - Billing country
  - `shippingPhoneNumber` - Shipping phone number
  - `shippingCountry` - Shipping country

  Metadata filters:
  - `lines.metadata` - Order lines metadata
  - `transactions.metadata` - Transactions metadata
  - `fulfillments.metadata` - Fulfillments metadata

  Modified Filters:
  - `giftCard` was split into:
    - `isGiftCardBought` - Boolean for gift card purchases inside order
    - `isGiftCardUsed` - Boolean for gift card usage
  - `status` - Now "Order Status" (previously named "Fulfillment Status"), has options for order statuses (e.g. Cancelled, Draft, etc.)
  - `fulfilments.status` (previously `fulfillmentStatus`) - Separate fulfillment status filter (e.g. Fulfilled, Partially Fulfilled, Refunded, etc.)

  Due to migration to `where` API, following filters were removed:
  - `preorder` - Preorder filter completely removed
  - `paymentStatus` - Replaced by more specific payment status filters

- [#5369](https://github.com/saleor/saleor-dashboard/pull/5369) [`d1c02d1`](https://github.com/saleor/saleor-dashboard/commit/d1c02d107043a7d5ae6981cdd34c19a4c56a50a1) Thanks [@szczecha](https://github.com/szczecha)! - Editor.js no more cause error during saving

- [#5367](https://github.com/saleor/saleor-dashboard/pull/5367) [`70dbf11`](https://github.com/saleor/saleor-dashboard/commit/70dbf119cc84e377965aa3b01feb049505337a5c) Thanks [@poulch](https://github.com/poulch)! - You can now navigate back from collection details to collection list

- [#5629](https://github.com/saleor/saleor-dashboard/pull/5629) [`8185085`](https://github.com/saleor/saleor-dashboard/commit/81850851e0ea313f76a2f98397b2062eb09aae88) Thanks [@witoszekdev](https://github.com/witoszekdev)! - Extension details page now hides webhook deliveries that have no attempt (e.g. deleted after some time by Saleor) and if no delivery has an attempt is shows a message with explanation.
