# Social Header Links

A lightweight, open-source Discourse Theme Component that adds customizable inline SVG or custom uploaded icon social media links to the Discourse header.

## Features

- Add as many social links as you need directly from the Discourse Admin UI using native `type: objects` settings.
- Built-in inline SVG icons with zero dependency on Font Awesome brand icons.
- **Custom icon uploads** (`custom_icon`) so you can use any SVG, PNG, or WebP icon not in the built-in list.
- **Per-link new tab control** (`open_in_new_tab`) with `rel="noopener noreferrer"` automatically applied when enabled.
- **Per-link enable/disable toggle** (`enabled`) to temporarily hide links without deleting them.
- **Per-link device visibility** (`show_on`: `all`, `desktop`, or `mobile`) to keep mobile headers uncluttered.
- Choose placement relative to the search icon (`before_search` or `after_search`).
- Uses Discourse's modern `api.headerIcons.add` API and Glimmer (`.gjs`) components.
- Inherits active theme colors (`--header_primary`, `--tertiary`, `--d-hover`) for seamless light and dark theme support.
- Accessible with `aria-label`, `title`, and `:focus-visible` keyboard focus support.
- Safe URL validation for both link destinations and uploaded icon URLs (`http:`, `https:`, `mailto:`, and safe relative paths; skips empty or invalid entries).
- Localized settings descriptions in English (`en`) and Turkish (`tr_TR`).

## Supported Built-in Icons

- Instagram
- TikTok
- X
- YouTube
- Facebook
- GitHub
- Discord
- Reddit
- LinkedIn
- Telegram
- Website (generic globe icon)
- Custom (use any uploaded SVG, PNG, or WebP via **Custom icon upload**)

## Installation

1. Go to your Discourse Admin panel: **Appearance → Themes & components** (or **Customize → Themes → Components** on older versions).
2. Click **Install**.
3. Choose **From a git repository**.
4. Enter the repository URL:
   ```
   https://github.com/akanora/discourse-social-header-links
   ```
5. Click **Install**.
6. Attach the component to your active theme(s) under **Include component on these themes**.

### Minimum Requirements

- Discourse **3.3.0** or later.

## Configuration

Open the **Social Header Links** component settings in your Discourse Admin panel:

1. **Social links (`social_links`)**: Add one or more entries. Each entry includes:
   - **Display name** (`name`): Accessible label and hover tooltip (e.g., `GitHub`).
   - **URL** (`url`): Destination URL (e.g., `https://github.com/your-org`). Empty or invalid URLs are automatically ignored.
   - **Icon** (`icon`): Choose one of the built-in inline SVG icons, or select `custom` to use an uploaded image.
   - **Custom icon upload** (`custom_icon`): Optional SVG, PNG, or WebP image. When uploaded, it overrides the built-in icon.
   - **Open in new tab** (`open_in_new_tab`): Enabled by default for each link. Opens links with `target="_blank" rel="noopener noreferrer"`.
   - **Enabled** (`enabled`): Enabled by default. Turn off to temporarily hide a link without deleting it.
   - **Visibility** (`show_on`): Choose `all`, `desktop`, or `mobile`.
2. **Position (`position`)**:
   - `before_search` — Display the links before the header search icon (default).
   - `after_search` — Display the links after the header search icon.

## Development

Created and maintained by [akanora](https://github.com/akanora).

## License

This project is licensed under the [MIT License](LICENSE).
