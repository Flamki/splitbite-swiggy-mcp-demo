"use client";

import {
  BadgePercent,
  Bot,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  Crown,
  Home,
  IndianRupee,
  ListChecks,
  MapPin,
  Minus,
  Plus,
  ReceiptText,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Utensils,
  Users,
  WalletCards,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  CartLine,
  formatRupees,
  getItem,
  getRestaurant,
  lateParticipant,
  menuItems,
  participants,
  restaurants,
  splitBill,
  starterCart,
  summarizeCart,
} from "@/lib/swiggy-mcp";

type View = "room" | "food" | "cart" | "split" | "agent";

type McpTrace = {
  tool: string;
  status: "pending" | "success" | "error";
  detail: string;
};

const navItems: Array<{
  id: View;
  label: string;
  icon: typeof Home;
}> = [
  { id: "room", label: "Room", icon: Home },
  { id: "food", label: "Food", icon: Utensils },
  { id: "cart", label: "Cart", icon: ReceiptText },
  { id: "split", label: "Split", icon: ListChecks },
  { id: "agent", label: "Agent", icon: Bot },
];

export default function HomePage() {
  const [view, setView] = useState<View>("room");
  const [cart, setCart] = useState<CartLine[]>(starterCart);
  const [selectedParticipant, setSelectedParticipant] = useState(participants[4].id);
  const [optimized, setOptimized] = useState(false);
  const [lateJoined, setLateJoined] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationLabel, setLocationLabel] = useState("Work - Bangalore");
  const [gpsStatus, setGpsStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );
  const [geoPoint, setGeoPoint] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [mcpTrace, setMcpTrace] = useState<McpTrace[]>([
    {
      tool: "get_addresses",
      status: "pending",
      detail: "Waiting to run local MCP stub",
    },
    {
      tool: "search_restaurants",
      status: "pending",
      detail: "Needs addressId from first call",
    },
    {
      tool: "optimize_group_cart",
      status: "pending",
      detail: "Uses current group cart",
    },
  ]);

  const people = lateJoined ? [...participants, lateParticipant] : participants;
  const summary = useMemo(() => summarizeCart(cart, optimized), [cart, optimized]);
  const splits = useMemo(
    () => splitBill(cart, people, optimized),
    [cart, optimized, people],
  );
  const cartQuantity = cart.reduce((total, line) => total + line.quantity, 0);
  const inviteLink = "https://splitbite.app/room/friday-lunch";
  const filteredRestaurants = useMemo(
    () => filterRestaurants(searchQuery),
    [searchQuery],
  );
  const filteredMenuItems = useMemo(
    () => filterMenuItems(searchQuery),
    [searchQuery],
  );

  function addItem(itemId: string) {
    const existingLine = cart.find(
      (line) =>
        line.itemId === itemId && line.participantId === selectedParticipant,
    );

    if (existingLine) {
      setCart((current) =>
        current.map((line) =>
          line.id === existingLine.id
            ? { ...line, quantity: line.quantity + 1 }
            : line,
        ),
      );
      setView("cart");
      return;
    }

    setCart((current) => [
      ...current,
      {
        id: `line-${Date.now()}`,
        itemId,
        participantId: selectedParticipant,
        quantity: 1,
      },
    ]);
    setView("cart");
  }

  function updateQuantity(lineId: string, delta: number) {
    setCart((current) =>
      current
        .map((line) =>
          line.id === lineId
            ? { ...line, quantity: Math.max(line.quantity + delta, 0) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }

  function addLateFriend() {
    setLateJoined(true);
    setSelectedParticipant(lateParticipant.id);
    setCart((current) => [
      ...current,
      {
        id: `line-${Date.now()}`,
        itemId: "bk-crispy",
        participantId: lateParticipant.id,
        quantity: 1,
      },
    ]);
  }

  async function copyInvite() {
    await navigator.clipboard?.writeText(inviteLink);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setGpsStatus("error");
      setLocationLabel("GPS unavailable");
      return;
    }

    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setGeoPoint({ latitude, longitude });
        setLocationLabel(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        setGpsStatus("ready");
      },
      () => {
        setGpsStatus("error");
        setLocationLabel("Location permission needed");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 300000,
        timeout: 10000,
      },
    );
  }

  async function runMcpFlow() {
    const nextTrace: McpTrace[] = [];

    async function callTool(tool: string, args: Record<string, unknown>) {
      nextTrace.push({
        tool,
        status: "pending",
        detail: "Calling /api/mcp/food",
      });
      setMcpTrace([...nextTrace]);

      const response = await fetch("/api/mcp/food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: `${tool}-${Date.now()}`,
          method: "tools/call",
          params: {
            name: tool,
            arguments: args,
          },
        }),
      });
      const payload = await response.json();

      const data = payload.result?.data;
      nextTrace[nextTrace.length - 1] = {
        tool,
        status: payload.result?.success ? "success" : "error",
        detail: summarizeToolResult(tool, data),
      };
      setMcpTrace([...nextTrace]);
      return data;
    }

    try {
      const addressData = await callTool("get_addresses", {});
      const addressId = addressData?.addresses?.[0]?.id ?? "addr-work-bangalore";
      await callTool("search_restaurants", {
        addressId,
        location: geoPoint,
        query: "burger pizza biryani",
      });
      await callTool("optimize_group_cart", {
        cart,
        participantCount: people.length,
        mode: "delivery_fee",
      });
    } catch {
      setMcpTrace((current) => [
        ...current,
        {
          tool: "client",
          status: "error",
          detail: "Local MCP flow failed",
        },
      ]);
    }
  }

  return (
    <main className="swiggy-app">
      <header className="app-header">
        <div className="location-row">
          <div>
            <span>Deliver to</span>
            <strong>
              <MapPin size={15} aria-hidden="true" />
              {locationLabel}
            </strong>
          </div>
          <button className="brand-chip" type="button" onClick={useCurrentLocation}>
            <Crown size={14} aria-hidden="true" />
            {gpsStatus === "loading" ? "GPS..." : "GPS"}
          </button>
        </div>

        <label className="search-control">
          <Search size={18} aria-hidden="true" />
          <input
            aria-label="Search dishes or restaurants"
            placeholder="Search dishes or restaurants"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setView("food");
            }}
            onFocus={() => setView("food")}
          />
        </label>

        <div className="product-switcher" aria-label="Swiggy product surfaces">
          <button className="selected" type="button">
            Food
          </button>
          <button type="button">Instamart</button>
          <button type="button">Dineout</button>
        </div>
      </header>

      <section className="app-screen" aria-live="polite">
        {view === "room" ? (
          <RoomView
            copied={copied}
            lateJoined={lateJoined}
            onCopyInvite={copyInvite}
            onLateFriend={addLateFriend}
            onStartFood={() => setView("food")}
            people={people}
            saved={summary.saved}
          />
        ) : null}

        {view === "food" ? (
          <FoodView
            addItem={addItem}
            filteredMenuItems={filteredMenuItems}
            filteredRestaurants={filteredRestaurants}
            people={people}
            searchQuery={searchQuery}
            selectedParticipant={selectedParticipant}
            setSelectedParticipant={setSelectedParticipant}
          />
        ) : null}

        {view === "cart" ? (
          <CartView
            cart={cart}
            optimized={optimized}
            people={people}
            setOptimized={setOptimized}
            summary={summary}
            updateQuantity={updateQuantity}
          />
        ) : null}

        {view === "split" ? (
          <SplitView
            splits={splits}
            summary={summary}
            onCopyInvite={copyInvite}
            copied={copied}
          />
        ) : null}

        {view === "agent" ? (
          <AgentView
            geoPoint={geoPoint}
            mcpTrace={mcpTrace}
            onRunMcpFlow={runMcpFlow}
          />
        ) : null}
      </section>

      <div className="checkout-bar">
        <div>
          <span>
            {cartQuantity} items - {splits.length} people
          </span>
          <strong>{formatRupees(summary.total)}</strong>
        </div>
        <button type="button" onClick={() => setView("split")}>
          Checkout
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <nav className="tabbar" aria-label="Primary app navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={view === item.id ? "active" : ""}
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
            >
              <Icon size={19} aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </main>
  );
}

function RoomView({
  copied,
  lateJoined,
  onCopyInvite,
  onLateFriend,
  onStartFood,
  people,
  saved,
}: {
  copied: boolean;
  lateJoined: boolean;
  onCopyInvite: () => void;
  onLateFriend: () => void;
  onStartFood: () => void;
  people: typeof participants;
  saved: number;
}) {
  return (
    <div className="view-stack">
      <section className="hero-room">
        <div className="powered-line">
          <ShieldCheck size={15} aria-hidden="true" />
          Powered by Swiggy MCP
        </div>
        <h1>Friday Office Lunch</h1>
        <p>Shared food ordering room with one Swiggy checkout.</p>
        <div className="room-actions">
          <button className="primary-action" type="button" onClick={onStartFood}>
            Add food
            <ChevronRight size={17} aria-hidden="true" />
          </button>
          <button className="icon-action" type="button" onClick={onCopyInvite}>
            {copied ? <Check size={17} /> : <Share2 size={17} />}
          </button>
        </div>
      </section>

      <section className="metric-grid">
        <div>
          <strong>{people.length}</strong>
          <span>joined</span>
        </div>
        <div>
          <strong>{formatRupees(saved)}</strong>
          <span>AI saved</span>
        </div>
        <div>
          <strong>24m</strong>
          <span>best ETA</span>
        </div>
      </section>

      <section className="offer-strip">
        <span>
          <BadgePercent size={15} aria-hidden="true" />
          Group Saver
        </span>
        <span>Late friend protection</span>
        <span>Auto split</span>
      </section>

      <section className="surface-card">
        <div className="section-title">
          <div>
            <span>Participants</span>
            <h2>Live room</h2>
          </div>
          <Users size={19} aria-hidden="true" />
        </div>

        <div className="people-list">
          {people.map((person) => (
            <div className="person-row" key={person.id}>
              <div className="person-avatar" style={{ background: person.color }}>
                {person.name[0]}
              </div>
              <div>
                <strong>{person.name}</strong>
                <span>{person.role === "host" ? "Host payer" : person.status}</span>
              </div>
              <i className={person.status} />
            </div>
          ))}
        </div>

        {!lateJoined ? (
          <button className="secondary-action full" type="button" onClick={onLateFriend}>
            Simulate late friend joining
          </button>
        ) : null}
      </section>
    </div>
  );
}

function FoodView({
  addItem,
  filteredMenuItems,
  filteredRestaurants,
  people,
  searchQuery,
  selectedParticipant,
  setSelectedParticipant,
}: {
  addItem: (itemId: string) => void;
  filteredMenuItems: typeof menuItems;
  filteredRestaurants: typeof restaurants;
  people: typeof participants;
  searchQuery: string;
  selectedParticipant: string;
  setSelectedParticipant: (participantId: string) => void;
}) {
  return (
    <div className="view-stack">
      <section className="view-heading">
        <div>
          <span>Food MCP catalog</span>
          <h1>{searchQuery ? "Search results" : "Restaurants near you"}</h1>
        </div>
        <select
          aria-label="Ordering as"
          value={selectedParticipant}
          onChange={(event) => setSelectedParticipant(event.target.value)}
        >
          {people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
      </section>

      <section className="restaurant-rail" aria-label="Restaurant recommendations">
        {filteredRestaurants.map((restaurant) => (
          <article className="restaurant-card" key={restaurant.id}>
            <img src={restaurant.image} alt="" />
            <div>
              <h2>{restaurant.name}</h2>
              <p>{restaurant.cuisine}</p>
              <span>
                <Star size={13} aria-hidden="true" />
                {restaurant.rating} - {restaurant.eta}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="surface-card">
        <div className="section-title">
          <div>
            <span>Popular with this group</span>
            <h2>{filteredMenuItems.length ? "Quick add" : "No matches yet"}</h2>
          </div>
          <Sparkles size={19} aria-hidden="true" />
        </div>

        <div className="menu-stack">
          {filteredMenuItems.map((item) => {
            const restaurant = getRestaurant(item.restaurantId);
            return (
              <article className="dish-row" key={item.id}>
                <img src={item.image} alt="" />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {restaurant.name} - {formatRupees(item.price)}
                  </span>
                  {item.popular ? <em>Popular</em> : null}
                </div>
                <button type="button" onClick={() => addItem(item.id)}>
                  <Plus size={17} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function CartView({
  cart,
  optimized,
  people,
  setOptimized,
  summary,
  updateQuantity,
}: {
  cart: CartLine[];
  optimized: boolean;
  people: typeof participants;
  setOptimized: (value: boolean) => void;
  summary: ReturnType<typeof summarizeCart>;
  updateQuantity: (lineId: string, delta: number) => void;
}) {
  return (
    <div className="view-stack">
      <section className="optimizer-card">
        <div>
          <span>
            <Bot size={15} aria-hidden="true" />
            Invisible AI
          </span>
          <h1>Best Combo Mode</h1>
          <p>
            Consolidate compatible burger meals to save{" "}
            {formatRupees(summary.rawFees - (summary.rawFees - 84))} on shared fees.
          </p>
        </div>
        <button type="button" onClick={() => setOptimized(!optimized)}>
          {optimized ? "Undo" : "Apply"}
        </button>
      </section>

      <section className="surface-card">
        <div className="section-title">
          <div>
            <span>Shared cart</span>
            <h2>{cart.length} items added</h2>
          </div>
          <Truck size={19} aria-hidden="true" />
        </div>

        <div className="cart-stack">
          {cart.map((line) => {
            const item = getItem(line.itemId);
            const restaurant = getRestaurant(item.restaurantId);
            const person = people.find((entry) => entry.id === line.participantId);
            return (
              <article className="cart-row" key={line.id}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{person?.name} - {restaurant.name}</span>
                  <em>{formatRupees(item.price * line.quantity)}</em>
                </div>
                <div className="qty-stepper">
                  <button type="button" onClick={() => updateQuantity(line.id, -1)}>
                    <Minus size={15} aria-hidden="true" />
                  </button>
                  <b>{line.quantity}</b>
                  <button type="button" onClick={() => updateQuantity(line.id, 1)}>
                    <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="total-card">
        <Row label="Subtotal" value={formatRupees(summary.subtotal)} />
        <Row label="Taxes" value={formatRupees(summary.tax)} />
        <Row label="Delivery + platform" value={formatRupees(summary.fees)} />
        <Row label="AI savings" value={formatRupees(summary.saved)} positive />
      </section>
    </div>
  );
}

function SplitView({
  copied,
  onCopyInvite,
  splits,
  summary,
}: {
  copied: boolean;
  onCopyInvite: () => void;
  splits: ReturnType<typeof splitBill>;
  summary: ReturnType<typeof summarizeCart>;
}) {
  return (
    <div className="view-stack">
      <section className="view-heading">
        <div>
          <span>One payer checkout</span>
          <h1>Split settled</h1>
        </div>
        <WalletCards size={24} aria-hidden="true" />
      </section>

      <section className="surface-card">
        <div className="section-title">
          <div>
            <span>Who owes what</span>
            <h2>Auto calculated</h2>
          </div>
          <IndianRupee size={19} aria-hidden="true" />
        </div>

        <div className="split-stack">
          {splits.map((split) => (
            <article className="split-row" key={split.participant.id}>
              <div className="person-avatar" style={{ background: split.participant.color }}>
                {split.participant.name[0]}
              </div>
              <div>
                <strong>{split.participant.name}</strong>
                <span>
                  Items {formatRupees(split.itemTotal)} - Fees{" "}
                  {formatRupees(split.fees)}
                </span>
              </div>
              <b>{formatRupees(split.owes)}</b>
            </article>
          ))}
        </div>
      </section>

      <section className="pay-card">
        <span>Host pays Swiggy once</span>
        <strong>{formatRupees(summary.total)}</strong>
        <p>Participants reimburse through UPI, Splitwise, or wallet after checkout.</p>
        <button className="primary-action full" type="button">
          Open Swiggy checkout
          <ChevronRight size={17} aria-hidden="true" />
        </button>
        <button className="secondary-action full" type="button" onClick={onCopyInvite}>
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "Copied invite" : "Copy room invite"}
        </button>
      </section>
    </div>
  );
}

function AgentView({
  geoPoint,
  mcpTrace,
  onRunMcpFlow,
}: {
  geoPoint: { latitude: number; longitude: number } | null;
  mcpTrace: McpTrace[];
  onRunMcpFlow: () => void;
}) {
  return (
    <div className="view-stack">
      <section className="view-heading">
        <div>
          <span>Developer quickstart</span>
          <h1>MCP agent trace</h1>
        </div>
        <Bot size={24} aria-hidden="true" />
      </section>

      <section className="agent-card">
        <div>
          <span>Real Swiggy MCP session</span>
          <strong>POST /api/mcp/food</strong>
          <p>
            Connect OAuth once. After that this route forwards JSON-RPC calls to
            Swiggy Food MCP with your user session.
          </p>
        </div>
        <a className="primary-action full" href="/api/auth/swiggy/start">
          Connect Swiggy account
          <ChevronRight size={17} aria-hidden="true" />
        </a>
        <button className="primary-action full" type="button" onClick={onRunMcpFlow}>
          Run first tool flow
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </section>

      <section className="surface-card">
        <div className="section-title">
          <div>
            <span>Food server allowlist</span>
            <h2>Tool calls</h2>
          </div>
          <ShieldCheck size={19} aria-hidden="true" />
        </div>

        <div className="trace-stack">
          {mcpTrace.map((entry, index) => (
            <article className={`trace-row ${entry.status}`} key={`${entry.tool}-${index}`}>
              <b>{index + 1}</b>
              <div>
                <strong>{entry.tool}</strong>
                <span>{entry.detail}</span>
              </div>
              <i>{entry.status}</i>
            </article>
          ))}
        </div>
      </section>

      <section className="total-card">
        <Row label="OAuth" value="PKCE ready" />
        <Row
          label="GPS"
          value={
            geoPoint
              ? `${geoPoint.latitude.toFixed(3)}, ${geoPoint.longitude.toFixed(3)}`
              : "not shared"
          }
        />
        <Row label="Server requested" value="Food" />
      </section>
    </div>
  );
}

function Row({
  label,
  positive,
  value,
}: {
  label: string;
  positive?: boolean;
  value: string;
}) {
  return (
    <div className={positive ? "total-row positive" : "total-row"}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function summarizeToolResult(tool: string, data: unknown) {
  if (!data || typeof data !== "object") {
    return "No data returned";
  }

  if (tool === "get_addresses") {
    const addresses = (data as { addresses?: unknown[] }).addresses ?? [];
    return `${addresses.length} saved address returned`;
  }

  if (tool === "search_restaurants") {
    const foundRestaurants =
      (data as { restaurants?: unknown[] }).restaurants ?? [];
    return `${foundRestaurants.length} restaurants matched near work`;
  }

  if (tool === "optimize_group_cart") {
    const summary = (data as { summary?: { saved?: number } }).summary;
    return `${formatRupees(summary?.saved ?? 0)} estimated group saving`;
  }

  return "Tool call completed";
}

function filterRestaurants(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return restaurants;
  }

  return restaurants.filter((restaurant) =>
    [restaurant.name, restaurant.cuisine]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );
}

function filterMenuItems(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return menuItems;
  }

  return menuItems.filter((item) => {
    const restaurant = getRestaurant(item.restaurantId);
    return [item.name, item.category, restaurant.name, restaurant.cuisine]
      .join(" ")
      .toLowerCase()
      .includes(normalized);
  });
}
