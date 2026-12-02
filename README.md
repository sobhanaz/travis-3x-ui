# Travis — 3x-ui config status page

Travis is a panel and config controller reader based on 3x-ui. It is a single- and multi-panel volume page that lets a client look up the details of their config on 3x-ui and x-ui panels (Sanaei and Alireza panels). The config is searched by name only.

<p align="center">
  <img src="docs/home.png" alt="Search page with several panels" width="720">
</p>

## What is in this repository

- `index.php` — search page, one search box per panel/server (several panels can be added).
- `search.php` — result page: config status, expiry date, total/used/remaining volume, and client app download links.
- `assets/ban.html` and `assets/notfound.html` — error pages (invalid username, invalid input).
- `lang/en.php`, `lang/fa.php` — English and Persian strings.
- `info.example.php` — panel configuration template (see below).
- `functions.php`, `jdf.php` — helpers (`jdf.php` is a third-party Jalali date library, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)).

> **Scope:** this repository contains the front-end pages, language files and the configuration template. The server-side code that queries the panels is not part of it.

## Configuration

Copy the template and fill in your panel:

```bash
cp info.example.php info.php
```

```php
return [
    "panel_url"  => "https://panel.example.com:2053/path",
    "panel_user" => "admin",
    "panel_pass" => "your-password",
    "type"       => "sanaei",
    "crisp"      => "YOUR_CRISP_WEBSITE_ID",   // optional support chat
];
```

`info.php` is listed in `.gitignore` so your credentials are never committed. In `index.php` and `search.php`, replace `YOUR_CRISP_WEBSITE_ID` with your own Crisp website ID, or remove the Crisp snippet.

## Screenshots

| Result page | Invalid username | Invalid input |
|---|---|---|
| <img src="docs/result.png" width="320"> | <img src="docs/not-found.png" width="320"> | <img src="docs/forbidden.png" width="320"> |

## License

MIT — see [LICENSE](LICENSE).

## Contact

Need help deploying or customizing Travis for your own services? Get in touch:

[![website](https://img.shields.io/badge/🐺-website-4EA94B.svg?&logo=web&logoColor=white)](https://tecso.team)
[![Instagram](https://img.shields.io/badge/Instagram-%23E4405F.svg?logo=Instagram&logoColor=white)](https://www.instagram.com/sobhan_azimzadeh)
[![telegram](https://img.shields.io/badge/Telegram-2CA5E0.svg?&logo=telegram&logoColor=white)](https://t.me/sobhanazimzadeh)
