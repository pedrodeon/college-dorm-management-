import { hallwayPacketResponse } from "@/lib/hallway-packet-route";

/** The hallway's checkouts packet. See hallwayPacketResponse. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return hallwayPacketResponse(request, id, "checkouts");
}
