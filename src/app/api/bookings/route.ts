import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Booking } from "@/models/Booking";

const bookingSchema = z.object({
  type: z.enum(["package", "chardham", "cab"]),
  packageSlug: z.string().optional(),
  packageName: z.string().optional(),
  vehicleSlug: z.string().optional(),
  vehicleName: z.string().optional(),
  pickupLocation: z.string().optional(),
  dropLocation: z.string().optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  travelers: z.coerce.number().min(1),
  contactName: z.string().min(2),
  contactPhone: z.string().min(6),
  contactEmail: z.string().email(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Please sign in to book." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid booking data" },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.create({
      ...parsed.data,
      user: session.user.id,
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (err) {
    console.error("Booking creation error:", err);
    return NextResponse.json({ error: "Could not create booking." }, { status: 500 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  await connectDB();
  const bookings = await Booking.find({ user: session.user.id }).sort({ createdAt: -1 });

  return NextResponse.json(bookings);
}
