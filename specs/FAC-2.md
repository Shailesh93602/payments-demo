# FAC-2 Member since date on My Account

Request (word for word): On the My Account page, show when I joined, like "Member since March 2023", under the "User Settings" title.

## What changes
The My Account page (/user/settings) shows the signed-in user's join month and year, taken from the
account's creation date, as "Member since <Month> <YYYY>", directly under the "User Settings" title.

## Acceptance criteria
- AC-1: A signed-in user opens My Account (/user/settings). The page shows the text "Member since <full month name> <4-digit year>" of the date their account was created. For the test user (account created 9 March 2023) it reads exactly "Member since March 2023".
- AC-2: That "Member since ..." line is shown directly under the "User Settings" title, above the settings form.

## Not in scope
- Showing the join date anywhere else (side drawer, profile, other users).
- Showing the day, or a relative date ("2 years ago").
- Any change to the settings form fields or saving.

## Tests
(filled in after generation)
