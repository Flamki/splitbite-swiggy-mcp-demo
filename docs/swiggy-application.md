# Swiggy Builders Club Application Notes

## Track

Developer

## Product Name

SplitBite

## What Are You Building?

We are building a collaborative group food ordering platform on top of Swiggy MCP. Users create shared ordering rooms, invite friends or teammates, add food collaboratively, receive AI-assisted restaurant and cart optimization suggestions, and automatically split bills between participants.

The goal is to reduce coordination friction in office lunches, hostel orders, house parties, and team meals while increasing order completion rates and improving the Swiggy ordering experience.

## How It Works

A host creates a shared ordering room and invites participants through a link. Participants browse Swiggy-powered restaurant and menu data, add items to a live shared cart, and receive AI-assisted suggestions for restaurant choice, delivery fee savings, and group combinations.

Once the group finalizes the cart, one designated payer completes checkout through Swiggy, while SplitBite calculates participant-wise bill splits and reimbursement amounts.

## Architecture Overview

- Frontend: Mobile-first Next.js room interface running locally on 127.0.0.1 for prototype review.
- Realtime: Supabase Realtime or WebSocket room sync for participant, cart, and ready-state updates.
- Backend: Node.js API layer that stores room state and securely calls Swiggy MCP tools through JSON-RPC.
- AI: OpenAI model used only for optimization, grouping, and recommendation logic.
- Data handling: Prices, ETAs, restaurant availability, and checkout data are sourced from Swiggy MCP and displayed with Swiggy attribution.

## Current Local Prototype

- Runs locally on 127.0.0.1 for laptop review.
- Can be exposed on the same Wi-Fi network for phone testing with `npm run dev:mobile`.
- Uses mock Swiggy MCP-compatible endpoints until API access is approved.
- Includes a local Food MCP dev stub at `POST /api/mcp/food`.
- Includes OAuth 2.1 + PKCE routes:
  - `/api/auth/swiggy/start`
  - `/api/auth/swiggy/callback`
  - `/api/auth/swiggy/status`
  - `/api/auth/swiggy/logout`
- Forwards to real Swiggy MCP Food when the user has connected a Swiggy OAuth session.
- Uses browser GPS to capture the user's current location on HTTPS/local dev.
- Search filters restaurants and dishes in the mobile Food screen.
- Demonstrates the quickstart loop: `get_addresses`, `search_restaurants`, `optimize_group_cart`.
- Demonstrates the final mobile ordering workflow rather than a desktop admin dashboard.

## Mock MCP Routes

- `GET /api/swiggy-mcp/food/restaurants`
- `GET /api/swiggy-mcp/food/menu`
- `GET /api/swiggy-mcp/food/optimize`
- `GET /api/mcp/food`
- `POST /api/mcp/food`
- `GET /api/health`

## Access Form Answers

- Integration name: SplitBite
- Organization: SplitBite / independent developer prototype
- Redirect URI: `http://localhost:3000/api/auth/swiggy/callback` for dev; production HTTPS callback after approval.
- Servers requested: Food first. Instamart later for group groceries.
- Expected volume: Prototype stage, under 100 orders/day and under 5,000 tool calls/day during staging.
- Use case: Collaborative group food ordering rooms with AI-assisted cart optimization, one-person Swiggy checkout, and participant-wise bill splitting.
- Technical contact: use the developer email associated with the Builders Club application.
- Demo video: record the mobile app flow and Agent tab showing local MCP calls.

## Security And Privacy

- No scraping or reverse engineering.
- No resale or third-party sharing of MCP access.
- No hidden aggregation layer or brand masking.
- User transaction data remains governed by Swiggy platform terms.
- API keys stay server-side only.
- AI never fabricates price, ETA, availability, or discounts.

## Demo Script

1. Open the shared room.
2. Tap Agent and run the local MCP flow.
3. Show `get_addresses`, `search_restaurants`, and `optimize_group_cart` succeeding.
4. Tap Food and add items as different participants.
5. Tap Cart and apply AI optimizer.
6. Simulate a late friend joining.
7. Tap Split and show one-person Swiggy checkout handoff.
