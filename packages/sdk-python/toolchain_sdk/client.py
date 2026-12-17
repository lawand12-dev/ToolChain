"""Zero-dependency HTTP client for ToolChain REST v1 (https://toolchain.run/api/v1)."""

from __future__ import annotations

import json
import time
from typing import Any, Callable
from urllib.error import HTTPError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

DEFAULT_API_BASE = "https://toolchain.run/api/v1"
_RETRYABLE_STATUSES = {429, 502, 503, 504}


class ToolchainApiError(RuntimeError):
    """Raised when the ToolChain REST API returns a non-2xx HTTP status."""

    def __init__(self, message: str, status: int, body: Any = None) -> None:
        super().__init__(message)
        self.status = status
        self.body = body


TransportFn = Callable[[str, str, dict[str, str], bytes | None, float], tuple[int, bytes]]


def _default_transport(
    url: str,
    method: str,
    headers: dict[str, str],
    data: bytes | None,
    timeout: float,
) -> tuple[int, bytes]:
    req = Request(url, data=data, headers=headers, method=method)
    try:
        with urlopen(req, timeout=timeout) as resp:
            return int(resp.status), resp.read()
    except HTTPError as err:
        return int(err.code), err.read()


class ToolchainClient:
    """Typed client over ToolChain REST v1 endpoints using only Python stdlib."""

    def __init__(
        self,
        base_url: str = DEFAULT_API_BASE,
        timeout: float = 15.0,
        transport: TransportFn | None = None,
        max_retries: int = 2,
    ) -> None:
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self._transport = transport or _default_transport
        self.max_retries = max(0, min(5, max_retries))

    def _request(
        self,
        path: str,
        *,
        method: str = "GET",
        query: dict[str, Any] | None = None,
        body: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        clean_query = {
            k: ("true" if v is True else "false" if v is False else str(v))
            for k, v in (query or {}).items()
            if v is not None
        }
        suffix = f"?{urlencode(clean_query)}" if clean_query else ""
        url = f"{self.base_url}{path}{suffix}"
        headers = {"Accept": "application/json", "User-Agent": "toolchain-sdk-python/2.1.0"}
        payload: bytes | None = None
        if method == "POST":
            headers["Content-Type"] = "application/json"
            payload = json.dumps(body or {}).encode("utf-8")

        attempt = 0
        while True:
            status, raw = self._transport(url, method, headers, payload, self.timeout)
            if status in _RETRYABLE_STATUSES and attempt < self.max_retries:
                time.sleep(min(0.2 * (2**attempt), 4.0))
                attempt += 1
                continue
            break
        if status < 200 or status >= 300:
            try:
                err_body: Any = json.loads(raw.decode("utf-8"))
            except Exception:
                err_body = raw.decode("utf-8", errors="replace")
            raise ToolchainApiError(
                f"ToolChain API {method} {path} failed ({status})",
                status=status,
                body=err_body,
            )
        return json.loads(raw.decode("utf-8"))

    def search(
        self,
        q: str | None = None,
        *,
        category: str | None = None,
        subcategory: str | None = None,
        ecosystem: str | None = None,
        runtime_target: str | None = None,
        license_spdx: str | None = None,
        open_source: bool | None = None,
        self_hostable: bool | None = None,
        has_official_mcp: bool | None = None,
        limit: int | None = None,
        detail: str | None = None,
    ) -> dict[str, Any]:
        return self._request(
            "/search",
            query={
                "q": q,
                "category": category,
                "subcategory": subcategory,
                "ecosystem": ecosystem,
                "runtime_target": runtime_target,
                "license_spdx": license_spdx,
                "open_source": open_source,
                "self_hostable": self_hostable,
                "has_official_mcp": has_official_mcp,
                "limit": limit,
                "detail": detail,
            },
        )

    def get_resource(
        self,
        resource_id: str,
        *,
        detail: str = "summary",
        section: str | None = None,
        installed_version: str | None = None,
    ) -> dict[str, Any]:
        return self._request(
            f"/resource/{quote(resource_id, safe='')}",
            query={
                "detail": detail,
                "section": section,
                "installed_version": installed_version,
            },
        )

    def pin(
        self,
        id_or_name: str,
        *,
        license_policy: str = "no-copyleft",
        desired_version: str | None = None,
        range_style: str = "exact",
    ) -> dict[str, Any]:
        return self._request(
            f"/pin/{quote(id_or_name, safe='')}",
            query={
                "license_policy": license_policy,
                "desired_version": desired_version,
                "range_style": range_style,
            },
        )

    def compare(self, ids: list[str], *, fmt: str | None = None) -> dict[str, Any]:
        return self._request("/compare", query={"ids": ",".join(ids), "format": fmt})

    def compat(
        self,
        resource_id: str,
        *,
        target_id: str | None = None,
        path_to: str | None = None,
    ) -> dict[str, Any]:
        return self._request(
            f"/compat/{quote(resource_id, safe='')}",
            query={"target_id": target_id, "path_to": path_to},
        )

    def ecosystem(self, slug: str, *, include_polyglot: bool | None = None) -> dict[str, Any]:
        return self._request(
            f"/ecosystem/{quote(slug, safe='')}",
            query={"include_polyglot": include_polyglot},
        )

    def recipes(self, slug: str | None = None) -> dict[str, Any]:
        path = f"/recipes/{quote(slug, safe='')}" if slug else "/recipes"
        return self._request(path)

    def mcp_health(self) -> dict[str, Any]:
        return self._request("/mcp-health")

    def preflight(
        self,
        task: str,
        *,
        ecosystem: str | None = None,
        runtime_target: str | None = None,
        license_policy: str = "no-copyleft",
        stack_ids: list[str] | None = None,
        manifest_filename: str | None = None,
        manifest_content: str | None = None,
        max_candidates: int | None = None,
    ) -> dict[str, Any]:
        body: dict[str, Any] = {"task": task, "license_policy": license_policy}
        if ecosystem is not None:
            body["ecosystem"] = ecosystem
        if runtime_target is not None:
            body["runtime_target"] = runtime_target
        if stack_ids is not None:
            body["stack_ids"] = stack_ids
        if manifest_filename is not None:
            body["manifest_filename"] = manifest_filename
        if manifest_content is not None:
            body["manifest_content"] = manifest_content
        if max_candidates is not None:
            body["max_candidates"] = max_candidates
        return self._request("/preflight", method="POST", body=body)

    def check(
        self,
        proposals: list[dict[str, Any]],
        *,
        license_policy: str = "no-copyleft",
        max_cvss_block: float | None = None,
    ) -> dict[str, Any]:
        body: dict[str, Any] = {"proposals": proposals, "license_policy": license_policy}
        if max_cvss_block is not None:
            body["max_cvss_block"] = max_cvss_block
        return self._request("/check", method="POST", body=body)

    def audit(
        self,
        *,
        filename: str | None = None,
        content: str | None = None,
        dependencies: dict[str, str] | None = None,
        only: str = "problems",
    ) -> dict[str, Any]:
        body: dict[str, Any] = {"only": only}
        if filename is not None:
            body["filename"] = filename
        if content is not None:
            body["content"] = content
        if dependencies is not None:
            body["dependencies"] = dependencies
        return self._request("/audit", method="POST", body=body)

    def cost(self, ids: list[str], *, seats: int | None = None) -> dict[str, Any]:
        body: dict[str, Any] = {"ids": ids}
        if seats is not None:
            body["seats"] = seats
        return self._request("/cost", method="POST", body=body)

    def migrate(self, from_id: str, to_id: str) -> dict[str, Any]:
        return self._request("/migrate", method="POST", body={"from_id": from_id, "to_id": to_id})

    def health(self, ids: list[str]) -> dict[str, Any]:
        return self._request("/health", method="POST", body={"ids": ids})
