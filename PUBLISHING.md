# Publishing (maintainers only)

Instructions for publishing this extension to the VS Code Marketplace and Open VSX (Cursor). **Do not put real tokens in this file or commit them.**

## VS Code Marketplace

Use your Azure/VS Code publisher token:

```bash
vsce publish --pat YOUR_AZURE_TOKEN
```

## Open VSX (Cursor)

Cursor uses Open VSX. Use a token from [open-vsx.org](https://open-vsx.org) (not the Azure token).

### One-time setup

1. Sign in at [open-vsx.org](https://open-vsx.org) with GitHub; complete the publisher agreement.
2. In [User Settings → Tokens](https://open-vsx.org/user-settings/tokens), create a Personal Access Token.
3. Create the namespace (must match `publisher` in package.json, e.g. `arun-r`):
   ```bash
   npx ovsx create-namespace arun-r --pat YOUR_OPEN_VSX_TOKEN
   ```

### Publish

```bash
npx ovsx publish --pat YOUR_OPEN_VSX_TOKEN
```

### Verified badge (optional)

- Claim ownership of the namespace via an issue at [github.com/EclipseFdn/open-vsx.org](https://github.com/EclipseFdn/open-vsx.org).
- Manage namespace members in [Open VSX → Settings → Namespaces](https://open-vsx.org/user-settings/namespaces).
