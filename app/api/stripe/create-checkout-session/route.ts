import { NextRequest, NextResponse } from "next/server";

/**
 * Stripe Checkout Session API
 *
 * In production, set these environment variables:
 * - STRIPE_SECRET_KEY: Your Stripe secret key
 * - STRIPE_PRICE_PRO_MONTHLY: Price ID for Professional monthly
 * - STRIPE_PRICE_PRO_ANNUAL: Price ID for Professional annual
 * - STRIPE_PRICE_ORG_MONTHLY: Price ID for Organization monthly
 * - STRIPE_PRICE_ORG_ANNUAL: Price ID for Organization annual
 *
 * Without STRIPE_SECRET_KEY, this runs in demo mode and redirects directly to /welcome
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { plan, billing, email, name } = body;

    // Validate input
    if (!plan || !billing || !email || !name) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!["professional", "organization"].includes(plan)) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    if (!["monthly", "annual"].includes(billing)) {
      return NextResponse.json(
        { error: "Invalid billing cycle" },
        { status: 400 }
      );
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    // Demo mode: redirect to welcome page directly if Stripe not configured
    if (!stripeSecretKey) {
      console.log("[Stripe] Demo mode - redirecting to welcome page");
      const welcomeUrl = new URL("/welcome", req.nextUrl.origin);
      welcomeUrl.searchParams.set("name", name);
      welcomeUrl.searchParams.set("plan", plan);
      return NextResponse.json({ url: welcomeUrl.toString() });
    }

    // Production mode: create Stripe checkout session
    // Note: Requires `npm install stripe` and proper price IDs configured
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const Stripe = require("stripe");
      const stripe = new Stripe(stripeSecretKey);

      const PRICE_IDS: Record<string, Record<string, string>> = {
        professional: {
          monthly: process.env.STRIPE_PRICE_PRO_MONTHLY || "price_professional_monthly",
          annual: process.env.STRIPE_PRICE_PRO_ANNUAL || "price_professional_annual",
        },
        organization: {
          monthly: process.env.STRIPE_PRICE_ORG_MONTHLY || "price_organization_monthly",
          annual: process.env.STRIPE_PRICE_ORG_ANNUAL || "price_organization_annual",
        },
      };

      const priceId = PRICE_IDS[plan][billing];

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        customer_email: email,
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: `${req.nextUrl.origin}/welcome?name=${encodeURIComponent(name)}&plan=${plan}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.nextUrl.origin}/join`,
        metadata: { name, plan, billing },
        subscription_data: {
          metadata: { name, plan, billing },
          trial_period_days: 3,
        },
        allow_promotion_codes: true,
      });

      return NextResponse.json({ url: session.url });
    } catch (stripeError) {
      console.error("[Stripe] Module not installed or error:", stripeError);
      // Fallback to demo mode
      const welcomeUrl = new URL("/welcome", req.nextUrl.origin);
      welcomeUrl.searchParams.set("name", name);
      welcomeUrl.searchParams.set("plan", plan);
      return NextResponse.json({ url: welcomeUrl.toString() });
    }
  } catch (error) {
    console.error("[Stripe] Checkout session error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
