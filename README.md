# Free Japam (freejapam.digital)

Completely free, ad-supported japa match-3 game. No accounts, no cloud sync.

- **Play**: deity picker + full board, powers, 108-japa session target
- **Rank card**: PNG download (name, gotram, mobile, date, deity, japa count)
- **Not included**: handwritten PDF (Pro on [japam.digital](https://japam.digital))

## Develop

```bash
npm install
npm run dev
```

Opens at http://127.0.0.1:5174

## Deploy (Vercel)

1. Create a new Git repo and push this folder
2. Import in Vercel, set domain `freejapam.digital`
3. After AdSense approval, add ad unit scripts into `AdSlot` placeholders and `public/ads.txt`

## Assets

Game images and sounds are copied from the main Japam repo (`public/images`, `public/sounds`). When Japam assets change, re-copy or symlink as needed.
