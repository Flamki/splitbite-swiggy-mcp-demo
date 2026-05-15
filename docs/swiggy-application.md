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
- Backend: Node.js API layer that stores room state and securely calls Swiggy MCP tools.
- AI: OpenAI model used only for optimization, grouping, and recommendation logic.
- Data handling: Prices, ETAs, restaurant availability, and checkout data are sourced from Swiggy MCP and displayed with Swiggy attribution.

## Current Local Prototype

- Runs locally on 127.0.0.1 for laptop review.
- Can be exposed on the same Wi-Fi network for phone testing with `npm run dev:mobile`.
- Uses mock Swiggy MCP-compatible endpoints until API access is approved.
- Demonstrates the final mobile ordering workflow rather than a desktop admin dashboard.

## Mock MCP Routes

- `GET /api/swiggy-mcp/food/restaurants`
- `GET /api/swiggy-mcp/food/menu`
- `GET /api/swiggy-mcp/food/optimize`
- `GET /api/health`

## Security And Privacy

- No scraping or reverse engineering.
- No resale or third-party sharing of MCP access.
- No hidden aggregation layer or brand masking.
- User transaction data remains governed by Swiggy platform terms.
- API keys stay server-side only.
- AI never fabricates price, ETA, availability, or discounts.

## Demo Script

1. Open the shared room.
2. Show five participants in Friday Office Lunch.
3. Add items as different participants.
4. Apply AI optimizer and show fee savings.
5. Simulate a late friend joining.
6. Show instant bill recalculation.
7. Show one-person Swiggy checkout handoff.
