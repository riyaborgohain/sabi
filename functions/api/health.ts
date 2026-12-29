import { getPrismaClient } from "../lib/db";

export interface HealthDbClient {
  $queryRaw: (
    strings: TemplateStringsArray,
    ...values: readonly unknown[]
  ) => Promise<unknown>;
}

export async function handleHealthRequest(
  client: HealthDbClient,
): Promise<Response> {
  try {
    await client.$queryRaw`SELECT 1`;
    return Response.json({ ok: true, database: "connected" }, { status: 200 });
  } catch {
    return Response.json(
      { ok: false, database: "unavailable" },
      { status: 503 },
    );
  }
}

export async function onRequestGet(): Promise<Response> {
  return handleHealthRequest(getPrismaClient());
}
