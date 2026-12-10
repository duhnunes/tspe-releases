# Translating the TSPE documentation

The documentation is written in English, in [`docs/`](../docs). Each other
language has its own folder here, with the same file names:

| English page | Its translation |
| :--- | :--- |
| `docs/01-players/02-installation.mdx` | `locale/<language>/docs/01-players/02-installation.mdx` |

| Folder | Language |
| :--- | :--- |
| `pt-br` | Português (Brasil) |
| `es` | Español |
| `cs` | Čeština |
| `de` | Deutsch |
| `ru` | Русский |
| `fr` | Français |

A page with no translation shows the English page, with a notice. Only English
is updated when TSPE changes, so a translation may be missing or behind.

## Translate a page

1. Copy the English page to the same path in your language's folder, or open
   the translation that is already there.
2. Translate the frontmatter `title` and `description`, the headings and the
   text.
3. Open a pull request with that page.

## Keep these as they are

- **Code blocks.** Copy them exactly from the English page. Only translate
  the labels inside `mermaid` diagrams and a code block's `title="..."`.
- **These words, in English:** plugin, framework, SDK, API, log, hot reload,
  and the names TSPE and Truck Simulator Plugin Extender. TSPE loads
  **plugins**: never call them "mods".
- **Commands, file names, paths and identifiers** such as `tspe list`,
  `tspe.log` or `add_hotkey`.
- **Links.** Point to the same page. A link to a section uses the heading as
  translated in that page: `#установка`, not `#installation`.
- **The notice that TSPE is unofficial** and not affiliated with SCS
  Software, on every page that has it.

Interface text and sidebar categories are in `_labels.json`, and the
homepage text in `home.json`, in each language's folder. Translate the
values; never change the keys.

Reports of problems with TSPE are written in English.
