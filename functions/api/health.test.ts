import { describe, expect, it } from "vitest";
import { handleHealthRequest, type HealthDbClient } from "./health";

describe("GET /api/health", () => {
  it("returns 200 when database query succeeds", async () => {
    const client: HealthDbClient = {
      $queryRaw: async () => [{ "1": 1 }],
    };
    const response = await handleHealthRequest(client);
    const body = (await response.json()) as {
      ok: boolean;
      database: string;
    };
    expect(response.status).toBe(200);
    expect(body).toEqual({ ok: true, database: "connected" });
  });

  it("returns 503 without leaking connection details on failure", async () => {
    const client: HealthDbClient = {
      $queryRaw: async () => {
        throw new Error("postgres://secret:pass@host/db");
      },
    };
    const response = await handleHealthRequest(client);
    const text = await response.text();
    expect(response.status).toBe(503);
    expect(text).toBe('{"ok":false,"database":"unavailable"}');
    expect(text).not.toContain("secret");
  });
});
