![CJ UI Kit logo](assets/cj-ui-kit-logo.png)

# CJ UI Kit

A reusable FSCSS component library for building consistent user interfaces with less repetitive styling.

## Components

- Design Tokens: reusable colours, backgrounds, text, borders, radii and shadows.
- Buttons: primary, secondary, outline, ghost, danger, small and large.
- Cards: standard, interactive and statistics.
- Badges: success, warning, danger, info and neutral.
- Alerts: success, warning, danger and info.
- Form Inputs: reusable input fields.
- Avatars: customizable avatar sizes.

## Usage

Import the components you need:

```fscss
@import((
  cj-root,
  cj-button,
  cj-primary,
  cj-outline,
  cj-card,
  cj-badge,
  cj-alert,
  cj-input,
  cj-avatar
) from cj-ui-kit)

@cj-root()
```

CJ UI Kit is available through the FSCSS Libraries directory.

## Local Usage 

You can also import directly from the source file:

```fscss
@import((
  cj-root,
  cj-button,
  cj-primary,
  cj-card
) from "../module/cj-ui-kit.fscss")

@cj-root()
```

## Compilation

Compile the library:

```bash
fscss module/cj-ui-kit.fscss module/cj-ui-kit.css
```

Compile the example:

```bash
cd example
fscss example.fscss style.css
```

Open "example/index.html" in a browser to view the component showcase.

## Project Structure

```text
cj-ui-kit/
├── assets/
│   └── cj-ui-kit-logo.png
├── module/
│   ├── cj-ui-kit.fscss
│   └── cj-ui-kit.css
├── example/
│   ├── example.fscss
│   ├── style.css
│   ├── index.html
│   ├── docs.css
│   ├── docs.js
│   └── cj-profile.png
├── LICENSE
├── package.json
└── README.md
```

## Author

Joshua Onofe
Creator and Maintainer of CJ UI Kit.
Founder of CJ-Tech17.
