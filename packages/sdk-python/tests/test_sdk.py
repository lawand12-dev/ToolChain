import json
import unittest
from toolchain_sdk import (
    DEFAULT_API_BASE,
    TOOLCHAIN_TOOL_SPECS,
    ToolchainApiError,
    ToolchainClient,
    execute_tool_call,
    to_anthropic_tools,
    to_callable_tools,
    to_openai_tools,
)


class ToolchainSdkTests(unittest.TestCase):
    def test_client_requests_and_adapters(self) -> None:
        calls: list[tuple[str, str, bytes | None]] = []

        def transport(url: str, method: str, _headers: dict[str, str], body: bytes | None, _timeout: float):
            calls.append((url, method, body))
            return 200, json.dumps({"ok": True, "url": url}).encode("utf-8")

        client = ToolchainClient(transport=transport)
        self.assertEqual(client.base_url, DEFAULT_API_BASE)

        client.search("fastapi", ecosystem="python", limit=3)
        self.assertIn("/api/v1/search?q=fastapi&ecosystem=python&limit=3", calls[0][0])

        client.pin("tech:pydantic")
        self.assertIn("/api/v1/pin/tech%3Apydantic", calls[1][0])

        client.preflight("Python API with Postgres", ecosystem="python")
        self.assertEqual(calls[2][1], "POST")
        self.assertTrue(calls[2][0].endswith("/preflight"))

        self.assertEqual(len(to_openai_tools()), len(TOOLCHAIN_TOOL_SPECS))
        self.assertEqual(len(to_anthropic_tools()), len(TOOLCHAIN_TOOL_SPECS))

        execute_tool_call(client, "toolchain_check", {"proposals": [{"name": "pydantic"}]})
        self.assertTrue(calls[3][0].endswith("/check"))

        callables = to_callable_tools(client)
        callables["toolchain_pin"]("tech:zod")
        self.assertIn("/api/v1/pin/tech%3Azod", calls[4][0])

    def test_error_raises_toolchain_api_error(self) -> None:
        def failing_transport(_url: str, _method: str, _headers: dict[str, str], _body: bytes | None, _timeout: float):
            return 404, b'{"error":"not_found"}'

        client = ToolchainClient(transport=failing_transport)
        with self.assertRaises(ToolchainApiError) as ctx:
            client.get_resource("tech:missing")
        self.assertEqual(ctx.exception.status, 404)


if __name__ == "__main__":
    unittest.main()
