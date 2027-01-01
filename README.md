# Illiquid Labs Frontend

Illiquid Labs Frontend is UI for website https://www.illiquidlabs.io/ written in NextJS framework.

## Installation

Use the yarn package manager [yarn](https://yarnpkg.com/) to node modules.

```bash
# install node modules
yarn
# install husky
yarn husky install
```

## Usage

```bash
# start the project for development, on http://localhost:4300
yarn dev
# build it
yarn build
# serve the build
yarn start
# check types and code style
yarn type-check
yarn lint
```

Pages are rendered on a server, so hosting needs Node.js (`yarn start`) or a platform that runs Next.js, such as Vercel. Uploading static files is not enough.

## Structure

| Folder                                     | What goes there                                                                       | May import from            |
| ------------------------------------------ | ------------------------------------------------------------------------------------- | -------------------------- |
| `src/app/<page>`                           | The page, and everything only that page uses                                          | modules, shared code       |
| `src/modules/<name>`                       | Code for one subject, such as trades or the wallet, that several pages or modules use | other modules, shared code |
| `src/components`                           | Buttons, form fields, dialogs and the page layout, for the whole app                  | shared code                |
| `src/hooks`, `utils`, `types`, `constants` | Helpers that know nothing about a subject                                             | shared code                |
| `src/server`                               | Loading data for the first render of a page                                           | modules, shared code       |

`yarn lint` fails when an import breaks these rules. When a second page needs something from a page folder, move it to a module.

A few conventions:

- Import from the file that defines something. There are no `index` files that re-export.
- Components only render. Queries, mutations, form state and effects are in hooks.
- Query keys come from the `*Keys` object of their module, and blockchain transactions go through the `use*Transaction` hooks. Those refresh exactly what the transaction changed.
- Dialogs are `MessageModal`, `ConfirmModal` and `FormModal` from `components/dialogs`, opened with `openModal`.

## Settings

Environment variables, read when the site is built. All are optional.

| Variable                        | Default                                  |
| ------------------------------- | ---------------------------------------- |
| `NEXT_PUBLIC_API_URL`           | `https://api.illiquidlabs.io/`           |
| `NEXT_PUBLIC_MAINNET_LCD_URL`   | `https://terra-rest.publicnode.com`      |
| `NEXT_PUBLIC_TESTNET_LCD_URL`   | `https://terra-testnet-api.polkachu.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No analytics                             |

## Additional Requirement

[Terra Station Wallet Chrome Extension](https://chrome.google.com/webstore/detail/terra-station-wallet/aiifbnbfobpmeekipheeijimdpnlpgpp)

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
