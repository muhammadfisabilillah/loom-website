---
title: Troubleshooting
description: Common setup, PATH, store selection, and MCP issues.
---

## `loom: command not found` {#path-issues}

The CLI is not on your PATH.

1. Confirm the install ran: `pip show loom`.
2. Check that Python's script directory is on your PATH. On Windows this is typically `%APPDATA%\Python\Scripts` or the `Scripts` folder of your Python install.
3. Reinstall with `pip install loom` and reopen your terminal.

## Setup fails or the store looks empty

1. Run `loom setup` from the **root** of your project, not a subdirectory.
2. Confirm the project contains Python or JavaScript/TypeScript source files. Other file types are not ingested as symbols.
3. Delete the project-local store directory created by setup and run `loom setup` again to re-ingest.

## Wrong project's data appears

The store is selected per project directory. Make sure you run commands from the correct project root, and that you did not reuse a store across projects.

## MCP client does not show Loom tools

1. Confirm `loom setup` completed without errors; it registers the MCP server at the end.
2. Check your client's MCP server configuration for the Loom entry.
3. Restart or reload the client after setup.
4. Check the client's logs for MCP connection errors.

## Web UI does not open

1. Confirm the UI is running: `loom ui`.
2. Use the exact URL printed by the command.
3. Check that the port is not already in use by another process.

## Still stuck?

Search the [GitHub repository](https://github.com/muhammadfisabilillah/loom-memory) for open issues, or open a new one with your OS, Python version, and the command output.
