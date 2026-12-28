# History Atlas · 0.9.0-rc.1

[简体中文](README.md) · [Release manifest](RELEASE_MANIFEST.md) · [MIT](LICENSE) · [Third-party notices](THIRD_PARTY)

This standalone public source snapshot keeps the existing release-candidate version. The map displays modern Natural Earth land and relief. Dates organise local annotations. Historical boundaries and archival collections are excluded.

## Build and run

```sh
git clone https://github.com/fy2v5tpzk4-create/history-atlas.git
cd history-atlas
```

1. Clone the repository or extract its source archive into an empty location. Enter the directory containing this file and `build.py`. Keep the hidden `.github` directory.
2. Install Python 3.10 or later. Use `python3 build.py` on macOS or Linux, or `py -3 build.py` on Windows. Only the standard library is needed.
3. Open `dist/History-Atlas.html` in a modern browser with JavaScript enabled. Click **EN** in the header. The build and runtime need no network, account, server or API key.

Select a year and pin a note. Split view compares your own annotations against the same modern physical map. In Decisions, change a policy and select **Step** to inspect its effect. In My courses, select **New course** to create a local exercise. Export a blank paper or a response separately.

## Scope and known limits

- The physical map supports zoom, dates, pins, distances and area estimates. Historical territories, claim lines, event records and boundary changes are absent.
- The simulation engine retains 30 parameter sets, 80 policy configurations and the sandbox. Indices are fictional teaching devices. They cannot establish historical facts or predict real outcomes. Historical background essays and conclusions are excluded.
- Twenty procedural 3D illustrations use simplified, partly conjectural layouts, colours and proportions. Site references provide context only. No archive photography or archaeological accuracy is implied.
- The local editor starts empty. No bundled question bank, teacher keys, debriefs, prepared inquiries or archive. Source and library renderers are retained as source only. This snapshot does not provide full Cambridge 0470 or 9489 coverage or claim examination board approval.
- Physical iPad Safari, Windows, macOS and independent teacher review remain unverified.

Public saves use a separate browser storage key. Import only trusted JSON exported from this edition. Local-file storage and downloads depend on browser policy. Back up before moving the HTML. Courses, responses and exports are plaintext and visible to others with access to that browser. Keep classroom data out of the repository.

## Tests

Development checks require Node.js 20+ in addition to Python. Run from the project root.

```sh
python3 tests/public.py
node tests/sim.cjs
node tests/dynamics.cjs
```

Optional browser tests require network access to install the test tools.

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx --no-install playwright install webkit chromium
node tests/start.cjs webkit
node tests/export.cjs
```

On Windows use `py -3` in place of `python3`. Linux runners may need additional browser libraries as in the CI workflow. In a Git checkout, run `python3 tools/scan.py --history dist/History-Atlas.html`. See [SECURITY.md](SECURITY.md).

[GitHub Actions](https://github.com/fy2v5tpzk4-create/history-atlas/actions/workflows/check.yml) verifies the inventory, reproducibility and expected build hash, scans Git history and tests simulation dynamics and offline browser use on pushes and pull requests. CI audits the pinned npm versions and compares the vendored Three.js code and licence to the published package. No test outputs are uploaded.

## Rights and maintenance

Original program code is under the standard MIT licence. Three.js retains its own MIT terms. Natural Earth data is public domain. Keep all upstream notices. The code licence grants no rights to excluded works, trademarks or underlying publications. See [THIRD_PARTY](THIRD_PARTY).

Start a fresh repository from this snapshot only. Do not import private commits or earlier distributions. The manifest identifies the reviewed files. CI performs checks only. See [Contributing](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
