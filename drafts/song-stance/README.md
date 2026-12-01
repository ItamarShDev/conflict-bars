# Song stance lab (isolated draft)

A bilingual, interactive prototype for discussing **song stance at release**,
separate from sourced scene/geography. This is not a catalog reclassification.
It does not import or modify the artist-affiliation map, Next.js routes or data.

Run from the repository root (Node 20+; no install/build/API key required):

```sh
node drafts/song-stance/server.mjs
```

Open `http://localhost:4173`. Set `PORT` to override the port. Use
`?lang=he&song=tofan` to open a particular example in Hebrew.

If the environment already sets `PORT`, explicitly run
`PORT=4173 node drafts/song-stance/server.mjs` in Bash.

## Portable offline copy

```sh
node drafts/song-stance/build-standalone.mjs
```

Open the generated `drafts/song-stance/.cache/song-stance-standalone.html` directly in
Chrome, Edge, Safari or Firefox, with no server or network required. It bundles
the same data, styles and interactions into one file, omitting the optional
online fonts. Source links still require internet. Rebuild after editing any
draft source. The generated copy is gitignored and can be shared as a file.

The six curated examples cover a peace appeal, hawkish framing, conflicting
quoted slogans, Palestinian/Gaza themes outside the Israeli axis, and a
cross-scene collective. Two Hadag Nahash tracks deliberately receive different
readings: this demonstrates per-release interpretation, not an assertion that
the band changed its personal views. No faction/PLO membership is inferred.

Each evidence panel shows the original excerpt, a localized rendering, release
context, a one-sentence interpretation, uncertainty and source links. Labels
are provisional editorial examples based on the displayed catalog excerpts,
not a full-lyrics audit. Source sites may have their own access restrictions.
Scene tags describe documented scene/geography, not ethnicity or citizenship.
Dates retain the precision supplied by existing catalog records.

The draft has search, intersecting scene/stance filters, empty/reset states,
English/Hebrew RTL switching, evidence selection, shareable song/locale URLs,
model comparison and methodology notes. No data is submitted or stored.
Optional Google fonts fall back to system fonts without affecting operation.

This directory is not served by the production Next.js app. A PR can remain
unmerged while the draft runs independently through a session browser preview.
