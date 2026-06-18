---
title: "OWASP Top 10 — Application Design Flaws"
summary: "Lab notes from the TryHackMe room covering A02, A03, A06, and A10 — how design flaws lead to exploitable vulnerabilities."
date: 2026-01-10
tags: ["web-security", "owasp", "tryhackme"]
featured: true
externalUrl: "https://tryhackme.com"
---

## Overview

This project documents my learning from the **OWASP Top 10 2025: Application Design Flaws** room on TryHackMe. The room focuses on how architectural and design decisions create security weaknesses before a single line of vulnerable code is written.

## Key Takeaways

### A02 — Security Misconfiguration
- Default credentials and unnecessary features left enabled are common entry points.
- Hardening checklists should be applied at deployment, not as an afterthought.

### A03 — Software Supply Chain Failures
- Third-party dependencies introduce risk beyond your own codebase.
- Understanding where components come from is critical for threat modeling.

### A06 — Insecure Design
- Flaws in the threat model itself cannot be patched away with input validation alone.
- Security must be considered during the design phase, not bolted on later.

### A10 — Mishandling of Exceptional Conditions
- Error handling that leaks stack traces or internal state aids attackers.
- Graceful failure should never mean verbose failure.

## What I Practised

- Mapping design-level flaws to real-world attack scenarios
- Reviewing application architecture for common misconfiguration patterns
- Connecting OWASP categories to practical remediation steps

## Next Steps

- Apply these concepts during manual web app reviews using browser DevTools
- Document findings in a structured report format for future pentest practice
