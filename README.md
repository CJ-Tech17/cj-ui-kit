![CJ UI Kit logo](assets/cj-ui-kit-logo.png)

# CJ UI Kit

**A reusable FSCSS component library for building consistent user interfaces with less repetitive styling.**

CJ UI Kit is an open-source component library built with FSCSS. It provides reusable styling definitions that developers can import and use in their projects.

Created and maintained by **Joshua Onofe (CJ-Tech17)**, CJ UI Kit aims to make common interface styling easier to reuse and maintain.

## Features

CJ UI Kit currently provides **25 reusable FSCSS definitions** across six categories.

| Category | Description |
|---|---|
| Design Tokens | Reusable colours, backgrounds, text colours, borders, radii and shadows. |
| Buttons | Primary, secondary, outline, ghost, danger, small and large button styles. |
| Cards | Standard cards, interactive card styling and statistic cards. |
| Badges | Success, warning, danger, info and neutral styles. |
| Alerts | Success, warning, danger and informational alert styles. |
| Form Elements | Reusable input and avatar styles. |

The library also provides **19 CSS custom properties** for reusable design values.

## Getting Started

CJ UI Kit is available through the FSCSS Libraries directory.

Import the definitions you need:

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

You can then use the imported definitions in your FSCSS stylesheets.

## Usage Examples

### Buttons

```fscss
.my-button {
  @cj-button()
  @cj-primary()
}
```

Other available button styles include:

```fscss
.secondary-button {
  @cj-button()
  @cj-secondary()
}

.outline-button {
  @cj-button()
  @cj-outline()
}

.ghost-button {
  @cj-button()
  @cj-ghost()
}

.danger-button {
  @cj-button()
  @cj-danger()
}
```

### Cards

```fscss
.my-card {
  @cj-card()
}

.interactive-card {
  @cj-card()
  @cj-card-interactive()
}

.statistics-card {
  @cj-stat-card()
}
```

### Badges

```fscss
.status-badge {
  @cj-badge()
  @cj-badge-success()
}
```

Available badge variants:

- `cj-badge-success`
- `cj-badge-warning`
- `cj-badge-danger`
- `cj-badge-info`
- `cj-badge-neutral`

### Alerts

```fscss
.notification {
  @cj-alert()
  @cj-alert-info()
}
```

Available alert variants:

- `cj-alert-success`
- `cj-alert-warning`
- `cj-alert-danger`
- `cj-alert-info`

### Form Elements

```fscss
.form-input {
  @cj-input()
}

.profile-avatar {
  @cj-avatar()
}
```

## Definition Reference

The following definitions are available in CJ UI Kit.

### Design Tokens

- `cj-root`

### Buttons

- `cj-button`
- `cj-primary`
- `cj-secondary`
- `cj-outline`
- `cj-ghost`
- `cj-danger`
- `cj-button-sm`
- `cj-button-lg`

### Cards

- `cj-card`
- `cj-card-interactive`
- `cj-stat-card`

### Badges

- `cj-badge`
- `cj-badge-success`
- `cj-badge-warning`
- `cj-badge-danger`
- `cj-badge-info`
- `cj-badge-neutral`

### Alerts

- `cj-alert`
- `cj-alert-success`
- `cj-alert-warning`
- `cj-alert-danger`
- `cj-alert-info`

### Form Elements

- `cj-input`
- `cj-avatar`

## Design Tokens

CJ UI Kit provides 19 CSS custom properties through `cj-root`.

### Colours

| Property | Default Value |
|---|---|
| `--cj-primary` | `#16a36a` |
| `--cj-primary-dark` | `#108052` |
| `--cj-secondary` | `#2563eb` |
| `--cj-danger` | `#dc3545` |
| `--cj-warning` | `#f59e0b` |
| `--cj-success` | `#16a36a` |
| `--cj-info` | `#0ea5e9` |
| `--cj-bg` | `#f8fafc` |
| `--cj-surface` | `#ffffff` |
| `--cj-text` | `#17202a` |
| `--cj-muted` | `#64748b` |
| `--cj-border` | `#e2e8f0` |

### Border Radii

| Property | Default Value |
|---|---|
| `--cj-radius-sm` | `6px` |
| `--cj-radius` | `10px` |
| `--cj-radius-lg` | `16px` |
| `--cj-radius-xl` | `22px` |

### Shadows

| Property | Default Value |
|---|---|
| `--cj-shadow-sm` | `0 2px 8px rgba(0,0,0,0.05)` |
| `--cj-shadow` | `0 6px 20px rgba(0,0,0,0.08)` |
| `--cj-shadow-lg` | `0 12px 30px rgba(0,0,0,0.12)` |

## Local Development

To use the library directly from the repository, import the source file:

```fscss
@import((
  cj-root,
  cj-button,
  cj-primary,
  cj-card
) from "./module/cj-ui-kit.fscss")

@cj-root()
```

Adjust the import path according to the location of your FSCSS file.

## Compilation

Compile the example stylesheet from the repository root:

```bash
cd example
fscss example.fscss style.css
```

Open `index.html` in a browser to view the component showcase.

## Project Structure

```text
cj-ui-kit/
├── assets/
│   └── cj-ui-kit-logo.png
├── example/
│   ├── cj-profile.png
│   ├── docs.css
│   ├── docs.js
│   ├── example.fscss
│   ├── index.html
│   └── style.css
├── module/
│   ├── cj-ui-kit.css
│   └── cj-ui-kit.fscss
├── LICENSE
├── package.json
└── README.md
```

## License

CJ UI Kit is released under the **MIT License**. See the `LICENSE` file for details.

## Author

**Joshua Onofe (CJ-Tech17)**

Creator and Maintainer of CJ UI Kit.

Founder of CJ-Tech17.
