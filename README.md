# AnalystDeck Official Website (GitHub Pages)

Static marketing, pricing (₹299 INR / $5 USD), and legal compliance website for **AnalystDeck** (`Intrinsic Valuation`, `Intrinsic Fundamentals`, and `Investment Job Radar`).

## Quick 60-Second GitHub Pages Deployment
1. Create a new public repository on GitHub named `analystdeck`.
2. Upload all files inside this folder (`index.html`, `privacy.html`, `terms.html`, `refund.html`, `styles.css`, `script.js`, `README.md`) to the `main` branch.
3. Open **Settings -> Pages**, under **Build and deployment** select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
4. Your site will go live at `https://<your-github-username>.github.io/analystdeck/`.

## Wiring Live Dodo Payments Checkout
Once Dodo Payments approves your product, open `script.js` and paste your live Dodo checkout URL into line 2:
```js
const DODO_CHECKOUT_URL = "https://checkout.dodopayments.com/buy/...";
```
