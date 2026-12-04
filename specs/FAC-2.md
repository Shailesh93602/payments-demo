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
ContextQA requirement 462, suite 217, plan 217 (parallel 3). The sign-in prerequisite was swapped from the AI login to sign-in case 1203 (auth profile 5); the checks themselves are unchanged.

| Criterion | Test case | Status | Run on the build |
|---|---|---|---|
| AC-1 | 1220 Verify Member Since Date Display on User Settings Page | kept | passed (result 2927) |
| AC-2 | 1221 Verify Member Since Container Placement Relative to Heading and Form | kept | passed (result 2925) |
| - | 2065 (generated) Format excludes day and relative time | discarded: duplicates AC-1's exact-text check | - |

No criterion has a gap.
