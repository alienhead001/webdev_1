import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    // TODO: Wire to an email provider here.
    // Option A — Resend: import { Resend } from "resend";
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({ from: "...", to: "hello@neelaynest.com", subject: "New enquiry", html: ... });
    //
    // Option B — Nodemailer SMTP: configure transporter and call transporter.sendMail(...)

    console.log("[Contact] New enquiry:", {
      name:     body.name,
      email:    body.email,
      phone:    body.phone,
      checkIn:  body.checkIn,
      checkOut: body.checkOut,
      guests:   body.guests,
      room:     body.room,
      message:  body.message,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
