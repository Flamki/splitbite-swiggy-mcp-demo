# SplitBite Swiggy MCP Demo

SplitBite is a collaborative group food ordering prototype for Swiggy Builders Club.

The product is a shared ordering room where multiple participants can add food, see live cart changes, receive AI-assisted restaurant and delivery-fee optimization, split the bill automatically, and hand off final payment through Swiggy checkout.

## Local Demo

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

For phone testing on the same Wi-Fi network:

```bash
npm run dev:mobile
```

Then open `http://YOUR_LAPTOP_LAN_IP:3000` on your phone.

## Prototype Scope

- Shared room for group ordering
- Live cart simulation
- Mock Swiggy MCP restaurant, menu, price, ETA, and fee data
- Local mock MCP routes under `/api/swiggy-mcp/food/*`
- Invisible AI optimizer for compatible carts and delivery fee savings
- Automatic bill splitting across participants
- One-person checkout handoff model
- Mobile-first PWA-style interface
- Developer-track application copy

## Local API Routes

```text
GET /api/health
GET /api/swiggy-mcp/food/restaurants
GET /api/swiggy-mcp/food/menu
GET /api/swiggy-mcp/food/optimize
```

These routes are intentionally marked as mocked until Swiggy grants MCP access. In production, the backend route handlers would call approved Swiggy MCP tools with server-side credentials.

## Production Integration Plan

1. Next.js frontend hosts shared ordering rooms.
2. Backend API securely calls approved Swiggy MCP Food tools for restaurant, menu, pricing, cart, and checkout data.
3. Realtime room state syncs through Supabase or a managed WebSocket layer.
4. AI optimization runs server-side and never misrepresents Swiggy price, ETA, availability, or attribution.
5. Host completes final payment through approved Swiggy checkout flow.

## Why This Stack

Swiggy Builders Club asks developers to build on Swiggy MCP, not to copy Swiggy's internal frontend stack. This prototype uses a practical developer stack for fast validation while keeping the integration boundary clean: Swiggy MCP provides commerce data and checkout tools; SplitBite provides the collaborative group-ordering experience.

## Positioning

SplitBite is not a Swiggy competitor or aggregator. It is a collaboration layer on top of Swiggy ordering that reduces group coordination friction and can increase group order completion.
