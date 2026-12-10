<div align="center">
  <h1>TSPE</h1>
  <p>Truck Simulator Plugin Extender: the plugin layer that TSPE plugins run on, for American Truck Simulator and Euro Truck Simulator 2</p>
</div>

> **Unofficial community project.** TSPE is not affiliated with, endorsed by or supported by SCS Software. Euro Truck Simulator 2, American Truck Simulator and SCS Software are trademarks of their respective owners.

## Download

TSPE is downloaded only from its official page, [tspe.duhnunes.dev](https://tspe.duhnunes.dev). Plugins link to that page; they never ship TSPE's files.

- Players: `TSPE-<version>.zip`, from [tspe.duhnunes.dev/download](https://tspe.duhnunes.dev/download).
- Plugin authors: `TSPE-SDK-<version>.zip`, from [tspe.duhnunes.dev/sdk](https://tspe.duhnunes.dev/sdk).

## This repository

This repository holds the documentation site and the release downloads. The TSPE source is private. The site is built with [RDX](https://rdx-tool.vercel.app/).

```bash
pnpm install
pnpm dev
```

Requires Node.js 22.18+ or 24.11+.

### Releases

Each release is tagged `v<version>` and carries `TSPE-<version>.zip` and `TSPE-SDK-<version>.zip`. The two download redirects in `vercel.json` name that version, and they are the only place it is written: TSPE's release script rewrites them, and `release.ts` reads them back for the site. If the two disagree, the build fails.

## License

- **TSPE (the plugin you download):** free to use, under the terms in `TERMS.txt`, included in every download. Please share the link to the official page rather than re-uploading the files.
- **TSPE SDK:** MIT, included in the SDK download.
- **This documentation site:** [MIT](LICENSE).
