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
2. Tap GPS and allow location permission.
3. Search for `pizza` or `burger` and show live Food results.
4. Tap Agent and run the MCP quickstart flow.
5. Tap Food and add items as different people.
6. Tap Cart and show the shared cart changing.
7. Tap the AI optimizer and apply the suggested saving.
8. Simulate a late friend joining.
9. Tap Split and show updated per-person amounts.
10. Point to the fixed checkout bar for the final Swiggy handoff.
