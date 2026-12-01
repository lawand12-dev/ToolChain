# apps/catalog-cli

Command-line interface for the local catalog product.

## Commands

| Command            | Description                           |
| ------------------ | ------------------------------------- |
| `catalog start`    | Launch the browser UI                 |
| `catalog update`   | Update catalog data from sources      |
| `catalog validate` | Validate entries against JSON schema  |
| `catalog choices`  | Inspect locally saved project choices |

## Data locality

Project choices are stored locally and are never uploaded. No cloud sync.

## Development

```bash
cd apps/catalog-cli
npm install
npm run dev
```
