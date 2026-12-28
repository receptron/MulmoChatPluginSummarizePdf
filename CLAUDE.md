# CLAUDE.md

## Plugin Overview

PDF summarization plugin for MulmoChat. Extract and summarize content from PDF files.

## Common Guidelines

For standard plugin development guidelines, see:
https://github.com/receptron/GUIChatPluginTemplate/blob/main/CLAUDE.md

## Plugin-Specific Notes

### Features
- PDF content extraction
- Text summarization
- Document analysis support

### Dependencies
- `gui-chat-protocol`: Core protocol for GUI Chat plugins
- `marked`: Renders the summary in the Vue view. The build keeps it external, so it must stay in `dependencies`
- `dompurify`: Cleans the HTML that `marked` produces. Use `renderMarkdown` for anything shown with `v-html`. Also external

## Updating This Document

When making spec changes through discussion with Claude, update this file to reflect new constraints or architectural decisions.
