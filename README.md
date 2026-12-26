# React Unicons

<a href="https://www.npmjs.com/package/@iconscout/react-unicons"><img src="https://img.shields.io/npm/v/@iconscout/react-unicons?style=flat-square&color=1a66f0" alt="npm version"></a>
<a href="https://www.npmjs.com/package/@iconscout/react-unicons"><img src="https://img.shields.io/npm/dm/@iconscout/react-unicons?style=flat-square" alt="npm downloads per month"></a>

1,200+ [Unicons](https://iconscout.com/unicons/free-line-icons?utm_source=github&utm_medium=readme&utm_campaign=react-unicons) Line icons as React components, designed by [IconScout](https://iconscout.com/unicons?utm_source=github&utm_medium=readme&utm_campaign=react-unicons). Each icon is a separate file, so you can import only the ones you use.

> Starting a new project? [`@iconscout/unicons`](https://github.com/Iconscout/unicons#react) has a React `UniIcon` component that covers every Unicons style, with TypeScript types. This package keeps working for existing apps.

Browse and search the icons on [iconscout.com/unicons](https://iconscout.com/unicons/free-line-icons?utm_source=github&utm_medium=readme&utm_campaign=react-unicons). For setup guides and examples, read the [Unicons for React docs](https://docs.iconscout.com/docs/unicons/react).

## Install

```bash
npm install @iconscout/react-unicons
# or
yarn add @iconscout/react-unicons
# or
pnpm add @iconscout/react-unicons
```

## Usage

Import one icon by its file name, which keeps your bundle small:

```jsx
import UilReact from '@iconscout/react-unicons/icons/uil-react'

export const App = () => <UilReact size="32" color="#1a66f0" />
```

Or import by name from the package:

```jsx
import { UilReact } from '@iconscout/react-unicons'
```

File names are the icon names with a `uil-` prefix (`uil-react.js`), and component names are the same in PascalCase (`UilReact`).

### Props

| Prop | Default | |
|---|---|---|
| `size` | `24` | Width and height, in pixels |
| `color` | `'currentColor'` | Fill colour |

Other props, such as `className`, `style` or `aria-label`, are passed to the `<svg>`.

### TypeScript

Types are included, for the package import and for each `icons/uil-*` file. The props type is exported as `UniconProps`, and the type of every icon component as `Unicon`:

```tsx
import { UilReact, type Unicon, type UniconProps } from '@iconscout/react-unicons'

const Status = ({ icon: Icon, ...props }: { icon: Unicon } & UniconProps) => <Icon {...props} />

export const App = () => <Status icon={UilReact} size={20} />
```

## Unicons Pro

[Unicons Pro](https://iconscout.com/unicons?utm_source=github&utm_medium=readme&utm_campaign=react-unicons) subscribers can install a Pro build of this package with every Pro icon. It has the same package name and components, so your code doesn't change.

To get access, [email us](mailto:support@iconscout.com?subject=Unicons%20Pro%20NPM%20token) with the subject **Unicons Pro NPM token**, from the email address on your IconScout account. We'll send your private token with the setup steps. Keep the token out of your repository.

## Other Unicons packages

| Package | For |
|---|---|
| [`@iconscout/unicons`](https://github.com/Iconscout/unicons) | Every style: web font, SVG modules, `UniIcon` for React, Vue 3, Svelte and SolidJS, a `<uni-icon>` web component, TypeScript types |
| [`@iconscout/react-unicons-solid`](https://github.com/Iconscout/react-unicons-solid) | React, Solid |
| [`@iconscout/react-unicons-thinline`](https://github.com/Iconscout/react-unicons-thinline) | React, Thin Line |
| [`@iconscout/react-unicons-monochrome`](https://github.com/Iconscout/react-unicons-monochrome) | React, Monochrome |
| [`@iconscout/vue-unicons`](https://github.com/Iconscout/vue-unicons) | Vue 2, Line |
| [`@iconscout/vue-unicons-solid`](https://github.com/Iconscout/vue-unicons-solid) | Vue 2, Solid |
| [`@iconscout/vue-unicons-thinline`](https://github.com/Iconscout/vue-unicons-thinline) | Vue 2, Thin Line |
| [`@iconscout/react-native-unicons`](https://github.com/Iconscout/react-native-unicons) | React Native, Line |

There is also the [Unicons Figma plugin](https://www.figma.com/community/plugin/1334018023334266887), and the [IconScout MCP server](https://iconscout.com/mcp?utm_source=github&utm_medium=readme&utm_campaign=react-unicons) for AI assistants.

## Request an icon

Missing an icon? [Open an issue in the Unicons repo](https://github.com/Iconscout/unicons/issues/new?title=Icon%20request%3A%20) with its name and what it should show.

## License

Unicons are free for personal and commercial use under the [IconScout Simple License](LICENSE). Attribution is appreciated but not required.
