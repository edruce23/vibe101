---
title: "Content Discovery on Web Servers"
summary: "Write-up from the TryHackMe Content Discovery room — techniques for finding hidden directories, files, and endpoints."
date: 2026-01-08
tags: ["web-security", "enumeration", "tryhackme"]
featured: true
---

## Overview

Hidden content on web servers often holds the keys to further exploitation. This project covers techniques learned in the **Content Discovery** room on TryHackMe.

## Techniques Covered

### Manual Discovery
- Inspecting `robots.txt` and `sitemap.xml` for disallowed or listed paths
- Reviewing page source and JavaScript files for hardcoded endpoints
- Checking common backup file extensions (`.bak`, `.old`, `.swp`)

### Automated Enumeration
- Using wordlists with tools like Gobuster and ffuf
- Understanding HTTP status codes during directory brute-forcing (200, 301, 403)
- Tuning wordlists for the target technology stack

### Virtual Host Discovery
- Fuzzing the `Host` header to find subdomains or vhosts on shared infrastructure
- Recognising when a 403 response still confirms a valid path

## Lessons Learned

- A 403 Forbidden often means the resource **exists** — it may be bypassable.
- Always correlate findings across multiple discovery methods.
- Document every endpoint, even ones that appear uninteresting at first glance.

## Tools Used

- Browser DevTools
- Gobuster / ffuf (conceptual — as covered in the room)
- Custom and default wordlists
