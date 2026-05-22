import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    // 1. Authenticate user from the Authorization Bearer token header
    const authHeader = req.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Missing or invalid authorization token." }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized access clearance." }, { status: 401 });
    }

    const email = user.email;
    if (!email) {
      return NextResponse.json({ error: "Operator email profile missing." }, { status: 400 });
    }

    // 2. Query Stripe for a customer with this email
    const customers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    if (customers.data.length === 0) {
      return NextResponse.json(
        { error: "No active billing profile detected. Upgrade to a paid plan first to initialize billing." },
        { status: 400 }
      );
    }

    const customerId = customers.data[0].id;

    // 3. Create a Stripe Billing Customer Portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (err: unknown) {
    console.error("Stripe Portal Error:", err);
    return NextResponse.json(
      { error: "Failed to initialize secure billing dashboard connection." },
      { status: 500 }
    );
  }
}
