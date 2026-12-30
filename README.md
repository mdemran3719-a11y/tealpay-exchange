# TealPay Exchange

ভাইয়া আমি এইরকম একটা সেইম clone বানাতে চাই জেটা Website এবং androit apps দুটোই থাকবে তবে আগে website বানাতে চাই। logic আগে ডিজাইন বানাবো। ডিজাইন যেন সেইম হয়।

(The user wants a website clone of the two attached app screenshots. The design must be exactly the same as the screenshots ("ডিজাইন যেন সেইম হয়"). This phase is design only, with sample data. Login, real bKash/Nagad payments, admin panel and the Android app come later and are out of scope now.)

Locked (match the attached screenshots exactly):
- Dark teal/navy glassmorphism look, glowing teal card borders, green price pills (e.g. "$5"), gold/yellow BDT amounts, light-blue receive BDT amounts, mobile-first layout.
- Orders screen: title "Orders", Send/Receive segmented toggle, notification bell with a dot. Order cards: "Order 104876", Method tag (bKash, Nagad, Rocket, Upay), time "15:00", amount pill; rows Send / Receive / Profit with USD and BDT columns (e.g. Send $5 / 500 BDT, Receive $5.05 / 505 BDT, Profit $0.05 / 5 BDT); coin icon with "5 BDT"; "Add Order" button.
- My Order screen: Wallet Balance card ("$10.00 USD" with dropdown, "Balance: ৳60000 BDT", "Hold: $2.00" badge, "View ›", "+ Add" button), Search and Filter, tabs All / Active / Completed / Pending (switching tabs changes the list), order cards with clock timer "15:00" and yellow "Pay Now" button.
- Bottom navigation on every page: Order, My Order, Merchant Order, Wallet.

Open: Merchant Order and Wallet screens (no screenshots; design them in the same look), a desktop layout worked out from the mobile one, sample/mock data for now.

Build a real working app, not a clickable prototype; the screenshot files show layout, content and look and are never code to copy. Compare the built screens with the screenshots and fix visual differences.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c5265775-42cd-46fa-8bea-74428a54a7be).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
