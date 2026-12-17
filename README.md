# ivar-shell

The parts every section of [ivar.studio](https://ivar.studio) shares: header, footer, page layout, styles,
fonts, analytics snippet and company data (structured data). It is source code for Astro, not a site, and it
deploys nothing by itself.

Used by `ivar-site` (the main site) and `ivar-field-notes` (the blog at `/field-notes/`).

## Using it

```json
"@ivarstudios/shell": "github:ivarstudios/ivar-shell#v0.2.0"
```

```js
// astro.config.mjs
import ivarShell from '@ivarstudios/shell';
export default defineConfig({ integrations: [ivarShell()] });
```

| Import | What it is |
| :-- | :-- |
| `@ivarstudios/shell` | Astro integration: serves the fonts, icons and default social image, and copies them into the build |
| `@ivarstudios/shell/BaseLayout.astro` | The page layout: head, SEO tags, header, footer, styles |
| `@ivarstudios/shell/components/…` | `PageHero`, `ContourBg`, `Email` and the header and footer parts |
| `@ivarstudios/shell/i18n` | Languages, URL helpers, header and footer strings |
| `@ivarstudios/shell/schema` | The structured-data graph and its helpers |

`BaseLayout` props for pages without a translation: `alternates={['en']}` leaves out hreflang, and
`switchFallback="/field-notes/"` sets where the language switcher goes.

## Changing it

1. Edit here. Menu, footer and contact texts are in `src/ui/{en,sv}.json`.
2. Raise `version` in `package.json`, commit, and tag the commit (`git tag v0.3.0 && git push --tags`).
3. Update the tag in **both** `ivar-site` and `ivar-field-notes`, run `npm install`, build and deploy.

Until a site's tag is updated, it keeps the old header and footer.

## Rights

Code, logo and texts © IVAR Studios AB, all rights reserved. Montserrat and Source Serif 4 are under the SIL
Open Font License (see `licenses/`).
