import { NextResponse } from "next/server";

type BookingPayload = {
  name?: string;
  phone?: string;
  date?: string;
  eventType?: string;
  location?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;

    if (!body.name || !body.phone || !body.date || !body.eventType || !body.location) {
      return NextResponse.json(
        { message: "Please fill all required booking fields." },
        { status: 400 }
      );
    }

    const emailSummary = {
      to: "hello@luxaura.com",
      subject: `New Booking Inquiry: ${body.eventType}`,
      body: `Name: ${body.name}\nPhone: ${body.phone}\nDate: ${body.date}\nEvent: ${body.eventType}\nLocation: ${body.location}\nMessage: ${body.message || "N/A"}`
    };

    const waText = encodeURIComponent(
      `Hi, I want to book makeup.\nName: ${body.name}\nPhone: ${body.phone}\nDate: ${body.date}\nEvent: ${body.eventType}\nLocation: ${body.location}\nMessage: ${body.message || "N/A"}`
    );

    return NextResponse.json({
      success: true,
      message: "Booking inquiry submitted.",
      emailSummary,
      whatsappUrl: `https://wa.me/919876543210?text=${waText}`
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
