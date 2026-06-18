---
title: "Walking an Application — Manual Web App Review"
summary: "Notes from manually reviewing a web application for security issues using only browser developer tools."
date: 2026-01-05
tags: ["web-security", "app-review", "tryhackme"]
featured: false
---

## Overview

Before reaching for automated scanners, a manual walkthrough of a web application reveals logic flaws and hidden functionality that tools often miss. This project captures my approach from the **Walking An Application** room.

## Review Methodology

1. **Map the application** — browse every page, note forms, parameters, and cookies.
2. **Inspect requests** — use the Network tab to understand API calls and data flow.
3. **Modify inputs** — change parameter values, HTTP methods, and headers to test server behaviour.
4. **Check authentication flows** — test login, logout, session handling, and password reset.
5. **Look for hidden fields** — disabled inputs and hidden form fields may still be processed server-side.

## Key Observations

- Client-side validation can always be bypassed — never trust it as a security control.
- JavaScript files often contain API endpoints, keys, or debug information.
- Cookie attributes (`HttpOnly`, `Secure`, `SameSite`) reveal session security posture.

## Skills Developed

- Structured note-taking during manual testing
- Identifying interesting parameters for deeper testing
- Building a mental model of the application's attack surface
