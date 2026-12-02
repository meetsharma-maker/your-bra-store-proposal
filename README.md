# Your Bra Store · AI Search & Filter proposal

A single-page proposal for yourbrastore.com, prepared by IT Geeks.

All demo screens are real captures from the unpublished test theme **"AI Search and Filter"**. Clicking a screen opens the same page on that test theme. Nothing on the live store is changed.

## Sections

1. **Your requests, solved**: filters without reloads, search by name or style number, return labels, mobile filters
2. **The details**: sorting, colours, Type boxes, selected filters, pinned products, test theme first
3. **How it helps**: shopping moments for conversion (CRO) and order value (AOV), no promised numbers
4. **All features**: feature cards and a full feature list
5. **Next steps**: from test theme to live

## Files

- `index.html`: the built page (self-contained, served by Vercel)
- `source/template.html`: the page source
- `source/frames/`: captured test-theme screens and `manifest.json` (paths, click points, highlights)
- `source/build.js`: rebuilds `index.html`

## Rebuild

```
node source/build.js
```
