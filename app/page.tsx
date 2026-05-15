"use client";

import {
  ArrowRight,
  Bot,
  Check,
  Clock3,
  Copy,
  Crown,
  BadgePercent,
  Home as HomeIcon,
  IndianRupee,
  Link2,
  ListChecks,
  MapPin,
  Minus,
  Plus,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Utensils,
  Users,
  WalletCards,
  Zap,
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

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>(starterCart);
  const [selectedParticipant, setSelectedParticipant] = useState(participants[4].id);
  const [optimized, setOptimized] = useState(false);
  const [lateJoined, setLateJoined] = useState(false);
  const [copied, setCopied] = useState(false);

  const people = lateJoined ? [...participants, lateParticipant] : participants;
  const summary = useMemo(() => summarizeCart(cart, optimized), [cart, optimized]);
  const splits = useMemo(
    () => splitBill(cart, people, optimized),
    [cart, optimized, people],
  );
  const inviteLink = "127.0.0.1:3000/room/friday-lunch";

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

  const activeRestaurants = new Set(
    cart.map((line) => getItem(line.itemId).restaurantId),
  );
  const burgerCount = cart.filter(
    (line) => getItem(line.itemId).category === "burger",
  ).length;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <ReceiptText size={22} aria-hidden="true" />
          </div>
          <div>
            <h1>SplitBite</h1>
            <p>Collaborative ordering layer for Swiggy MCP</p>
          </div>
        </div>
        <div className="topbar-actions">
          <span className="powered">
            <ShieldCheck size={16} aria-hidden="true" />
            Powered by Swiggy MCP
          </span>
          <button className="secondary-button" type="button" onClick={copyInvite}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Copied" : "Invite"}
          </button>
          <button className="primary-button" type="button">
            Submit demo
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <section className="commerce-header" aria-label="Mobile commerce controls">
        <div className="location-line">
          <div>
            <span className="mini-label">Deliver to</span>
            <strong>
              <MapPin size={16} aria-hidden="true" />
              Work · Bangalore
            </strong>
          </div>
          <span className="one-badge">
            <Crown size={14} aria-hidden="true" />
            one
          </span>
        </div>

        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <span>Search dishes, restaurants, or rooms</span>
        </label>

        <div className="service-tabs" aria-label="Swiggy service context">
          <span className="active">Food</span>
          <span>Instamart</span>
          <span>Dineout</span>
        </div>

        <div className="offer-rail" aria-label="Active group ordering offers">
          <span>
            <BadgePercent size={15} aria-hidden="true" />
            Group saver
          </span>
          <span>Free delivery chance</span>
          <span>Reorder teams</span>
        </div>
      </section>

      <section className="page-grid" aria-label="SplitBite product demo">
        <aside className="column" id="room">
          <section className="panel">
            <div className="panel-header">
              <div className="room-title">
                <p className="eyebrow">Room</p>
                <h2>Friday Office Lunch</h2>
              </div>
              <span className="powered">
                <Users size={16} aria-hidden="true" />
                Live
              </span>
            </div>

            <div className="room-meta">
              <div className="stat">
                <strong>{people.length}</strong>
                <span>people</span>
              </div>
              <div className="stat">
                <strong>{summary.restaurantCount}</strong>
                <span>restaurants</span>
              </div>
              <div className="stat">
                <strong>{formatRupees(summary.saved)}</strong>
                <span>AI saved</span>
              </div>
            </div>

            <div className="participant-list">
              {people.map((person) => (
                <div className="participant" key={person.id}>
                  <div
                    className="avatar"
                    style={{ backgroundColor: person.color }}
                    aria-hidden="true"
                  >
                    {person.name.slice(0, 1)}
                  </div>
                  <div>
                    <p className="participant-name">{person.name}</p>
                    <p className="participant-status">
                      {person.role === "host" ? "Host payer" : person.status}
                    </p>
                  </div>
                  <span className={`status-dot ${person.status}`} />
                </div>
              ))}
            </div>

            <div className="invite-box">
              <span className="mini-label">Shared room link</span>
              <div className="invite-link">{inviteLink}</div>
              {!lateJoined ? (
                <button
                  className="ghost-button"
                  type="button"
                  onClick={addLateFriend}
                >
                  <Link2 size={16} aria-hidden="true" />
                  Simulate late friend
                </button>
              ) : (
                <span className="small-copy">
                  Isha joined late and the split recalculated instantly.
                </span>
              )}
            </div>
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2 className="panel-title">
                <WalletCards size={19} aria-hidden="true" />
                Checkout handoff
              </h2>
            </div>
            <div className="checkout-panel">
              <div className="checkout-status">
                <div>
                  <strong>Ayush pays once</strong>
                  <p className="small-copy">Others reimburse by UPI or Splitwise.</p>
                </div>
                <span className="powered">Swiggy checkout</span>
              </div>
              <button className="primary-button" type="button">
                Open Swiggy checkout
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <p className="small-copy">
                Prototype mode uses mocked MCP responses on 127.0.0.1. Production
                checkout would hand off to approved Swiggy MCP order tools.
              </p>
            </div>
          </section>
        </aside>

        <section className="column" id="food">
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Food MCP catalog</p>
                <h2 className="panel-title">Restaurants in range</h2>
              </div>
              <div className="select-wrap">
                <Users size={16} aria-hidden="true" />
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
              </div>
            </div>

            <div className="restaurant-grid">
              {restaurants.map((restaurant) => (
                <article className="restaurant" key={restaurant.id}>
                  <img src={restaurant.image} alt="" />
                  <div className="restaurant-content">
                    <h3>{restaurant.name}</h3>
                    <p>{restaurant.cuisine}</p>
                    <div className="restaurant-metrics">
                      <span className="pill">
                        <Star size={13} aria-hidden="true" />
                        {restaurant.rating}
                      </span>
                      <span className="pill">
                        <Clock3 size={13} aria-hidden="true" />
                        {restaurant.eta}
                      </span>
                      <span className="pill">
                        <Truck size={13} aria-hidden="true" />
                        {formatRupees(restaurant.deliveryFee)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="menu-list">
              {menuItems.map((item) => {
                const restaurant = getRestaurant(item.restaurantId);
                return (
                  <article className="menu-item" key={item.id}>
                    <img src={item.image} alt="" />
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        {restaurant.name} · {formatRupees(item.price)}
                        {item.popular ? " · Popular" : ""}
                      </p>
                    </div>
                    <button
                      className="primary-button"
                      type="button"
                      onClick={() => addItem(item.id)}
                    >
                      <Plus size={16} aria-hidden="true" />
                      Add
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel" id="cart">
            <div className="panel-header">
              <h2 className="panel-title">
                <ReceiptText size={19} aria-hidden="true" />
                Live shared cart
              </h2>
              <span className="small-copy">{cart.length} active lines</span>
            </div>
            <div className="cart-list">
              {cart.map((line) => {
                const item = getItem(line.itemId);
                const restaurant = getRestaurant(item.restaurantId);
                const person = people.find(
                  (entry) => entry.id === line.participantId,
                );
                return (
                  <div className="cart-line" key={line.id}>
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        {person?.name} · {restaurant.name} ·{" "}
                        {formatRupees(item.price * line.quantity)}
                      </p>
                    </div>
                    <div className="line-actions">
                      <button
                        className="icon-button"
                        type="button"
                        aria-label={`Reduce ${item.name}`}
                        onClick={() => updateQuantity(line.id, -1)}
                      >
                        <Minus size={15} aria-hidden="true" />
                      </button>
                      <span className="quantity">{line.quantity}</span>
                      <button
                        className="icon-button"
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => updateQuantity(line.id, 1)}
                      >
                        <Plus size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </section>

        <aside className="column right-column">
          <section className="panel" id="ai">
            <div className="panel-header">
              <h2 className="panel-title">
                <Bot size={19} aria-hidden="true" />
                Invisible AI optimizer
              </h2>
              <button
                className={optimized ? "secondary-button" : "primary-button"}
                type="button"
                onClick={() => setOptimized((current) => !current)}
              >
                <Sparkles size={16} aria-hidden="true" />
                {optimized ? "Undo" : "Apply"}
              </button>
            </div>

            <div className="ai-stack">
              <article className="ai-card featured">
                <h3>
                  <Zap size={17} aria-hidden="true" />
                  Best Combo Mode
                </h3>
                <p>
                  {burgerCount} burger orders detected. Consolidating compatible
                  meals through Burger King lowers shared delivery and platform
                  fees by {formatRupees(84)}.
                </p>
                <div className="ai-savings">
                  <div className="saving-cell">
                    <strong>{formatRupees(summary.rawFees)}</strong>
                    <span>before fees</span>
                  </div>
                  <div className="saving-cell">
                    <strong>{formatRupees(summary.fees)}</strong>
                    <span>after fees</span>
                  </div>
                  <div className="saving-cell">
                    <strong>{formatRupees(summary.saved)}</strong>
                    <span>saved</span>
                  </div>
                </div>
              </article>

              <article className="ai-card">
                <h3>
                  <Users size={17} aria-hidden="true" />
                  Viral nudge
                </h3>
                <p>
                  If 2 more people add Burger King meals, everyone with an active
                  order saves roughly {formatRupees(40)}.
                </p>
              </article>

              <article className="ai-card">
                <h3>
                  <Truck size={17} aria-hidden="true" />
                  Restaurant compatibility
                </h3>
                <p>
                  Active cart spans {activeRestaurants.size} restaurants. The
                  optimizer keeps Swiggy attribution visible and never changes
                  prices, ETA, or availability.
                </p>
              </article>
            </div>
          </section>

          <section className="panel" id="split">
            <div className="panel-header">
              <h2 className="panel-title">
                <IndianRupee size={19} aria-hidden="true" />
                Smart split
              </h2>
            </div>

            <div className="bill-list">
              {splits.map((split) => (
                <div className="bill-row" key={split.participant.id}>
                  <div>
                    <h4>{split.participant.name}</h4>
                    <p>
                      Items {formatRupees(split.itemTotal)} · Fees{" "}
                      {formatRupees(split.fees)}
                    </p>
                  </div>
                  <strong>{formatRupees(split.owes)}</strong>
                </div>
              ))}
            </div>

            <div className="total-box">
              <div className="total-line">
                <span>Subtotal</span>
                <strong>{formatRupees(summary.subtotal)}</strong>
              </div>
              <div className="total-line">
                <span>Taxes</span>
                <strong>{formatRupees(summary.tax)}</strong>
              </div>
              <div className="total-line">
                <span>Delivery + platform</span>
                <strong>{formatRupees(summary.fees)}</strong>
              </div>
              <div className="total-line grand">
                <span>Total</span>
                <strong>{formatRupees(summary.total)}</strong>
              </div>
            </div>
          </section>
        </aside>
      </section>

      <section className="application-band" aria-label="Builders Club application pack">
        <div className="application-grid">
          <article className="application-card">
            <p className="eyebrow">Application track</p>
            <h2>Click Developer</h2>
            <p>
              This demo is positioned as a developer/startup prototype: local on
              127.0.0.1, mock MCP responses before production access, and a clear
              path to approved Swiggy Food MCP tools.
            </p>
            <div className="architecture-list">
              <div className="architecture-step">
                <span>1</span>
                <p>Create shared ordering room and invite participants.</p>
              </div>
              <div className="architecture-step">
                <span>2</span>
                <p>Fetch Swiggy MCP restaurant/menu/pricing data through backend.</p>
              </div>
              <div className="architecture-step">
                <span>3</span>
                <p>Run AI optimization for compatible carts, delivery fees, and splits.</p>
              </div>
              <div className="architecture-step">
                <span>4</span>
                <p>Host completes final checkout through Swiggy-approved order flow.</p>
              </div>
            </div>
          </article>

          <article className="application-card">
            <h3>Use this in the Swiggy form</h3>
            <div className="copy-block">
              We are building a collaborative group food ordering platform on top
              of Swiggy MCP. Users create shared ordering rooms, invite friends or
              teammates, add food collaboratively, receive AI-assisted restaurant
              and cart optimization suggestions, and automatically split bills
              between participants. The goal is to reduce coordination friction in
              office lunches, hostel orders, house parties, and team meals while
              increasing order completion rates and improving the Swiggy ordering
              experience.
            </div>
          </article>
        </div>
      </section>

      <nav className="mobile-nav" aria-label="SplitBite mobile navigation">
        <a href="#room">
          <HomeIcon size={18} aria-hidden="true" />
          Room
        </a>
        <a href="#food">
          <Utensils size={18} aria-hidden="true" />
          Food
        </a>
        <a href="#cart">
          <ReceiptText size={18} aria-hidden="true" />
          Cart
        </a>
        <a href="#split">
          <ListChecks size={18} aria-hidden="true" />
          Split
        </a>
      </nav>

      <div className="sticky-checkout" aria-label="Current order summary">
        <div>
          <span>{splits.length} people</span>
          <strong>{formatRupees(summary.total)}</strong>
        </div>
        <button className="primary-button" type="button">
          Checkout
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
