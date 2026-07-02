import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Contact from "./Contact";

vi.mock("framer-motion", async () => {
  const ReactModule = await import("react");

  return {
    motion: {
      div: ReactModule.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
        ({ children, ...props }, ref) => (
          <div ref={ref} {...props}>
            {children}
          </div>
        )
      ),
    },
    useReducedMotion: () => true,
  };
});

vi.mock("@/hooks/useSectionInView", () => ({
  useSectionInView: () => [vi.fn(), true],
}));

describe("Contact", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("提交联系表单时携带防护头和蜜罐字段", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<Contact />);

    fireEvent.change(screen.getByLabelText("姓名"), {
      target: { value: " Test User " },
    });
    fireEvent.change(screen.getByLabelText("邮箱"), {
      target: { value: " test@example.com " },
    });
    fireEvent.change(screen.getByRole("textbox", { name: /消息/ }), {
      target: { value: " Hello there " },
    });
    fireEvent.click(screen.getByRole("button", { name: "发送消息" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Contact-Form": "BinaryLoveLetter",
        },
        body: JSON.stringify({
          name: "Test User",
          email: "test@example.com",
          message: "Hello there",
          website: "",
        }),
      })
    );
  });
});
