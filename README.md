# Spinnerwheel (deobfuscated) demo

This is a standalone static demo that runs the AhaSlides spinnerwheel using **pretty-printed (deobfuscated) JS bundles**.

## Run

From the repo root:

```bash
python3 -m http.server 4175 --bind 127.0.0.1 --directory spinnerwheel-deobfuscated-demo
```

Open:
- `http://127.0.0.1:4175/?entries=A|B|C|D&action=true`

Notes:
- The toolbar (`New / Save / Share`) only shows when `action=true` (omit it to hide).
- Entries are read from the `entries` query param (`|`-separated; URL-encode as needed).
