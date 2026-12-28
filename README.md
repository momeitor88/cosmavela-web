# cosmavela.es

The public web of Cosmavela, served by GitHub Pages at https://cosmavela.es.

- `/.well-known/assetlinks.json`: lets Android open `https://cosmavela.es/reto/…` and `/i/…` links in the app (package `com.rkill.cosmavela`). It lists the Play app-signing keys (the current classic one, the previous one still on installed builds, and the current post-quantum one) and the debug key.
- `/reto/<world>/` and `/i/<world>/`: what a challenge or an invitation link shows without the app. Built by `python build.py` from `templates/link.html` and `worlds.json`; commit the output.
- `.nojekyll`: without it Pages would not publish `.well-known`.
