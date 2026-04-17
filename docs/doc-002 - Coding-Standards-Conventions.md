---
id: doc-002
title: Coding Standards & Conventions
type: other
created_date: '2026-03-18 10:35'
updated_date: '2026-03-18 10:41'
---
# Project Coding Standards

This document outlines the coding standards and conventions for the Uptime Kuma Monitor project. Any future tools or scripts added to this project must adhere to these rules.

## 1. File Headers
Every script, configuration file, or documentation file must start with a standardized header block containing:
- **Title:** A short, descriptive name for the file.
- **Description:** A 1-2 sentence explanation of what the file does or configures.

**Example (Bash):**
```bash
#!/bin/bash
# ==============================================================================
# Title:        [Script Name]
# Description:  [What this script does]
# ==============================================================================
```

**Example (Markdown):**
```markdown
<!-- ============================================================================== -->
<!-- Title:        [Document Title]                                                 -->
<!-- Description:  [What this document covers]                                      -->
<!-- ============================================================================== -->
```

## 2. Environment Variables & `.env` Files
- **NEVER** read, edit, or commit the actual `.env` file via automated tools or version control.
- **ALWAYS** use an `example.env` (or `.env.example`) file as a template for environment variables.
- Users will manually copy `example.env` to `.env` and fill in their private credentials.

**Example (example.env):**
```env
# ==============================================================================
# Title:        Environment Configuration Template
# Description:  Template for local settings. Copy to .env and configure.
# ==============================================================================
UK_URL="http://your-kuma-instance.com:3001"
```

## 3. CLI Help Support (`-h`, `--help`)
All executable shell scripts must include built-in help documentation accessible via the `-h` or `--help` flags.

The help output must include:
1.  The Title and Description of the script.
2.  Basic Usage examples (e.g., `Usage: ./script.sh [OPTIONS]`).
3.  A formatted list of all available modifiers/flags and what they do.
