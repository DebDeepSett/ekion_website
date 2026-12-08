# ekion.in

Source for **www.ekion.in**, migrated from Framer to code. Built with **Vite + React**,
deployed to **GitHub Pages** on every push to `main`.

## Develop locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

- Copy and content: [`src/data.js`](src/data.js)
- Layout/sections: [`src/App.jsx`](src/App.jsx)
- Live dispatch panel, icons, pictograms and charts (SVG drawn in code): [`src/charts.jsx`](src/charts.jsx)
- Styles: [`src/index.css`](src/index.css)
- Feature illustrations (standalone SVGs): [`src/assets/illustrations/`](src/assets/illustrations)

## Contact form (Web3Forms)

The enquiry form posts to [Web3Forms](https://web3forms.com), which emails each
submission to the address the access key was created with.

1. Get a free access key at https://web3forms.com using the inbox that should receive enquiries.
2. Local dev: create `.env.local` with `VITE_WEB3FORMS_KEY=your-key`.
3. Production: in GitHub, **Settings → Secrets and variables → Actions → Variables**,
   add `WEB3FORMS_KEY`. The deploy workflow passes it into the build.

## Hosting on ekion.in (GitHub Pages)

`public/CNAME` sets the custom domain to `www.ekion.in`.

One-time setup:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. At your domain registrar, replace the Framer DNS records with:

   | Type  | Name  | Value                   |
   |-------|-------|-------------------------|
   | A     | @     | 185.199.108.153         |
   | A     | @     | 185.199.109.153         |
   | A     | @     | 185.199.110.153         |
   | A     | @     | 185.199.111.153         |
   | CNAME | www   | debdeepsett.github.io   |

3. In **Settings → Pages**, confirm the custom domain shows `www.ekion.in`, wait for the
   DNS check to pass, then tick **Enforce HTTPS**. `ekion.in` will redirect to `www.ekion.in`.
4. Remove/unpublish the domain from the Framer project so it stops claiming it.
