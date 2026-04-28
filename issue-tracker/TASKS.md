# Tasks

## Task 1 — Bug Fix: Priority validation

Users have reported that they can set issue priority to 0 or negative numbers, which should not be allowed. Priority must be between 1 and 5. Find the bug, write a failing test that reproduces it, then fix it.

## Task 2 — Feature: Auto-refresh issue list

After creating a new issue using the form, the issue list does not update until the page is manually refreshed. Fix this so the list updates automatically after a successful submission.

## Task 3 — Refactor: Centralize the API base URL

The API base URL `http://localhost:3001` is hardcoded in multiple frontend components. Extract it to a shared config so it only needs to be changed in one place.
