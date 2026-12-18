# ストックワン

ストックを管理するアプリです。

- `apps/web` — LINEミニアプリ向けのWeb画面（Vite + React）
- `apps/ios` — SwiftUIアプリ（`apps/ios/stock.xcodeproj`）

## Web版の開発

```sh
cd apps/web
npm ci
npm run dev
```

本番用のビルドには `npm run build` を使います。
