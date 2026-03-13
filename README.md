# Kattakada Evide Ullath - Code Sound Alerts

Hear your code health in real-time! This extension plays distinct sounds when your code has **errors**, **warnings**, or is **clean**.


## How It Works

The extension listens to VS Code's diagnostic events and tracks three states:

| State | Trigger | Sound |
|-------|---------|-------|
| ❌ Error | Any file has an error | Kattada evide ullath |
| ⚠️ Warning | Warnings present, no errors | Samsarangal Clear Ayirikkanam |
| ✅ Clean | No errors or warnings |Muneere Kannu chimmu |


## Where to get it

- **VS Code** — Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/) (search for “Kattakada Evide Ullath”).
- **Cursor** — Install from the Extensions view (search for “Kattakada Evide Ullath”); Cursor uses Open VSX.

## Release Notes

### 1.0.0

- Initial release
- Error, warning, and success sound alerts
- Cross-platform support (macOS, Windows, Linux)
- Smart debouncing and state-based sound playback
