import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/live", () => {
  it("只证明进程可响应，不检查外部配置", async () => {
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toEqual({
      status: "ok",
      probe: "live",
    });
  });
});
