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
- Local JSON-RPC MCP dev stub under `/api/mcp/food`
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
GET /api/mcp/food
POST /api/mcp/food
```

These routes are intentionally marked as mocked until Swiggy grants MCP access. In production, the backend route handlers would call approved Swiggy MCP tools with server-side credentials.

## Local MCP Tool Call

The app includes a local dev stub that mirrors the Swiggy quickstart loop. If `SWIGGY_MCP_FOOD_URL` and a bearer token are configured, the same route forwards calls to the real Swiggy MCP Food server.

```json
{
  "jsonrpc": "2.0",
  "id": "demo-1",
  "method": "tools/call",
  "params": {
    "name": "get_addresses",
    "arguments": {}
  }
}
```

It returns:

```json
{
  "jsonrpc": "2.0",
  "id": "demo-1",
  "result": {
    "success": true,
    "data": {}
  }
}
```

Supported local Food tools:

- `get_addresses`
- `search_restaurants`
- `get_menu`
- `optimize_group_cart`

## Real Swiggy MCP Mode

Set these environment variables locally or in Vercel:

```text
SWIGGY_MCP_FOOD_URL=https://mcp-staging.swiggy.com/food
SWIGGY_MCP_CLIENT_ID=...
SWIGGY_MCP_CLIENT_SECRET=...
SWIGGY_MCP_REDIRECT_URI=https://your-domain.vercel.app/api/auth/swiggy/callback
```

Then open `/api/auth/swiggy/start` to complete Swiggy OAuth. The callback stores the access token in an HTTP-only cookie, and `POST /api/mcp/food` forwards JSON-RPC calls to Swiggy. Without those credentials/session, the app uses the local stub so the demo still works end-to-end.

## Real Device Features

- Search filters restaurants and dishes inside the Food screen.
- GPS uses the browser geolocation API on HTTPS or localhost.
- Bottom navigation and checkout are fixed to the mobile viewport.

## Production Integration Plan

1. Next.js frontend hosts shared ordering rooms.
2. Agent/backend calls Swiggy MCP Food at `mcp-staging.swiggy.com/food`, then `mcp.swiggy.com/food` after production approval.
3. OAuth 2.1 with PKCE handles user session authorization.
4. Realtime room state syncs through Supabase or a managed WebSocket layer.
5. AI optimization runs server-side and never misrepresents Swiggy price, ETA, availability, or attribution.
6. Host completes final payment through approved Swiggy checkout flow.

## Why This Stack

Swiggy Builders Club asks developers to build on Swiggy MCP, not to copy Swiggy's internal frontend stack. This prototype uses a practical developer stack for fast validation while keeping the integration boundary clean: Swiggy MCP provides commerce data and checkout tools; SplitBite provides the collaborative group-ordering experience.

## Positioning

SplitBite is not a Swiggy competitor or aggregator. It is a collaboration layer on top of Swiggy ordering that reduces group coordination friction and can increase group order completion.
