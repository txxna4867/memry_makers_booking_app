import { supabase } from "@/lib/supabase";

export async function POST(req) {
  const data = await req.json();

  const { error } = await supabase.from("bookings").insert([
    {
      name: data.name,
      contact: data.contact,
      service: data.service,
      date: data.date,
      details: data.details,
      status: "pending",
    },
  ]);

  if (error) {
    return Response.json({ error });
  }

  return Response.json({ message: "Saved!" });
}
