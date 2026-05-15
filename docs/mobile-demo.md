# Mobile Demo Guide

Swiggy ordering behavior is mobile-first, so this prototype is designed to be shown as a phone app even when opened on a laptop.

## Option 1: Laptop Review

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

On desktop, the app is intentionally constrained to a phone-width viewport.

## Option 2: Real Phone Review

Run:

```bash
npm run dev:mobile
```

Find your laptop LAN IP:

```powershell
ipconfig
```

Open this from your phone on the same Wi-Fi:

```text
http://YOUR_LAPTOP_LAN_IP:3000
```

## Demo Flow

1. Show the Friday Office Lunch room.
2. Tap Food and add items as different people.
3. Tap Cart and show the shared cart changing.
4. Tap the AI optimizer and apply the suggested saving.
5. Simulate a late friend joining.
6. Tap Split and show updated per-person amounts.
7. Point to the sticky checkout bar for the final Swiggy handoff.
