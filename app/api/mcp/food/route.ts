import { NextRequest, NextResponse } from "next/server";
import {
  restaurants,
  menuItems,
  splitBill,
  starterCart,
  summarizeCart,
  participants,
  type CartLine,
} from "@/lib/swiggy-mcp";

const tools = [
  {
    name: "get_addresses",
    description: "Return saved delivery addresses for the signed-in user.",
  },
  {
    name: "search_restaurants",
    description: "Search Food restaurants near an addressId.",
  },
  {
    name: "get_menu",
    description: "Return menu items for a restaurantId.",
  },
  {
    name: "optimize_group_cart",
    description: "Optimize a collaborative cart for shared delivery fees.",
  },
];

export async function POST(request: NextRequest) {
  const body = await request.json();
  const id = body.id ?? null;

  if (body.method === "tools/list") {
    return jsonRpc(id, {
      success: true,
      data: { tools },
    });
  }

  if (body.method !== "tools/call") {
    return jsonRpc(id, {
      success: false,
      error: "Unsupported local MCP method",
    });
  }

  const toolName = body.params?.name;
  const args = body.params?.arguments ?? {};

  if (toolName === "get_addresses") {
    return jsonRpc(id, {
      success: true,
      data: {
        addresses: [
          {
            id: "addr-work-bangalore",
            label: "Work",
            city: "Bangalore",
            latitude: 12.9352,
            longitude: 77.6245,
          },
        ],
      },
    });
  }

  if (toolName === "search_restaurants") {
    return jsonRpc(id, {
      success: true,
      data: {
        addressId: args.addressId,
        query: args.query ?? "",
        restaurants,
      },
    });
  }

  if (toolName === "get_menu") {
    const restaurantId = args.restaurantId;
    return jsonRpc(id, {
      success: true,
      data: {
        restaurantId,
        items: restaurantId
          ? menuItems.filter((item) => item.restaurantId === restaurantId)
          : menuItems,
      },
    });
  }

  if (toolName === "optimize_group_cart") {
    const cart = Array.isArray(args.cart) ? (args.cart as CartLine[]) : starterCart;
    const summary = summarizeCart(cart, true);
    const splits = splitBill(cart, participants, true);

    return jsonRpc(id, {
      success: true,
      data: {
        recommendation:
          "Consolidate compatible items to reduce shared delivery and platform fees.",
        summary,
        splits,
      },
    });
  }

  return jsonRpc(id, {
    success: false,
    error: `Unknown Food tool: ${toolName}`,
  });
}

export function GET() {
  return NextResponse.json({
    server: "food",
    mode: "local-dev-stub",
    productionShape: "mcp.swiggy.com/food",
    stagingShape: "mcp-staging.swiggy.com/food",
    tools,
  });
}

function jsonRpc(id: string | number | null, result: unknown) {
  return NextResponse.json({
    jsonrpc: "2.0",
    id,
    result,
  });
}
