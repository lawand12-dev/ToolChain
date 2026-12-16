"""Zero-dependency tool adapters for OpenAI, Anthropic, LangGraph, CrewAI, and PydanticAI."""

from __future__ import annotations

from typing import Any, Callable
from .client import ToolchainClient

TOOLCHAIN_TOOL_SPECS: tuple[dict[str, Any], ...] = (
    {
        "name": "toolchain_preflight",
        "description": (
            "One-call task preflight: audit manifest, pin verified stack versions, "
            "surface hallucination traps and runtime conflicts, and return Context7 docs IDs."
        ),
        "parameters": {
            "type": "object",
            "required": ["task"],
            "properties": {
                "task": {"type": "string"},
                "ecosystem": {"type": "string"},
                "runtime_target": {"type": "string"},
                "manifest_filename": {"type": "string"},
                "manifest_content": {"type": "string"},
            },
        },
    },
    {
        "name": "toolchain_search",
        "description": "Search verified engineering tools with hard filters (ecosystem, license, category).",
        "parameters": {
            "type": "object",
            "properties": {
                "q": {"type": "string"},
                "ecosystem": {"type": "string"},
                "category": {"type": "string"},
                "license_spdx": {"type": "string"},
                "limit": {"type": "integer", "default": 5},
            },
        },
    },
    {
        "name": "toolchain_pin",
        "description": "Get the firewall-gated catalog version pin and manifest snippet for one package/tool.",
        "parameters": {
            "type": "object",
            "required": ["id_or_name"],
            "properties": {
                "id_or_name": {"type": "string"},
                "license_policy": {"type": "string", "enum": ["permissive-only", "no-copyleft", "any"]},
                "desired_version": {"type": "string"},
            },
        },
    },
    {
        "name": "toolchain_check",
        "description": "Run deterministic dependency firewall verdicts (pass/block/unknown) on proposed packages.",
        "parameters": {
            "type": "object",
            "required": ["proposals"],
            "properties": {
                "proposals": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "required": ["name"],
                        "properties": {
                            "name": {"type": "string"},
                            "version": {"type": "string"},
                        },
                    },
                },
                "license_policy": {"type": "string", "enum": ["permissive-only", "no-copyleft", "any"]},
            },
        },
    },
    {
        "name": "toolchain_compare",
        "description": "Compare 2-5 technologies side-by-side (facts and trade-offs, never crowns a winner).",
        "parameters": {
            "type": "object",
            "required": ["ids"],
            "properties": {
                "ids": {"type": "array", "items": {"type": "string"}, "minItems": 2, "maxItems": 5},
            },
        },
    },
    {
        "name": "toolchain_audit",
        "description": "Audit a manifest (package.json, pyproject.toml, Cargo.toml, go.mod) for EOL, CVEs, licenses.",
        "parameters": {
            "type": "object",
            "properties": {
                "filename": {"type": "string"},
                "content": {"type": "string"},
                "only": {"type": "string", "enum": ["all", "problems"]},
            },
        },
    },
)


def execute_tool_call(client: ToolchainClient, name: str, args: dict[str, Any]) -> dict[str, Any]:
    """Dispatch any ToolChain adapter tool call by name."""
    if name == "toolchain_preflight":
        return client.preflight(
            task=str(args["task"]),
            ecosystem=args.get("ecosystem"),
            runtime_target=args.get("runtime_target"),
            manifest_filename=args.get("manifest_filename"),
            manifest_content=args.get("manifest_content"),
        )
    if name == "toolchain_search":
        return client.search(
            q=args.get("q"),
            ecosystem=args.get("ecosystem"),
            category=args.get("category"),
            license_spdx=args.get("license_spdx"),
            limit=args.get("limit"),
        )
    if name == "toolchain_pin":
        return client.pin(
            str(args["id_or_name"]),
            license_policy=str(args.get("license_policy") or "no-copyleft"),
            desired_version=args.get("desired_version"),
        )
    if name == "toolchain_check":
        return client.check(
            list(args.get("proposals") or []),
            license_policy=str(args.get("license_policy") or "no-copyleft"),
        )
    if name == "toolchain_compare":
        return client.compare(list(args.get("ids") or []))
    if name == "toolchain_audit":
        return client.audit(
            filename=args.get("filename"),
            content=args.get("content"),
            only=str(args.get("only") or "problems"),
        )
    raise ValueError(f"Unknown ToolChain tool: {name}")


def to_openai_tools() -> list[dict[str, Any]]:
    """OpenAI Chat Completions / Responses API / Agents SDK tool definitions."""
    return [
        {
            "type": "function",
            "function": {
                "name": spec["name"],
                "description": spec["description"],
                "parameters": spec["parameters"],
            },
        }
        for spec in TOOLCHAIN_TOOL_SPECS
    ]


def to_anthropic_tools() -> list[dict[str, Any]]:
    """Anthropic Messages API / Claude Agent SDK tool definitions."""
    return [
        {
            "name": spec["name"],
            "description": spec["description"],
            "input_schema": spec["parameters"],
        }
        for spec in TOOLCHAIN_TOOL_SPECS
    ]


def to_callable_tools(client: ToolchainClient) -> dict[str, Callable[..., dict[str, Any]]]:
    """Plain Python callables suitable for PydanticAI, LangGraph, CrewAI, or custom agents."""

    def toolchain_preflight(
        task: str,
        ecosystem: str | None = None,
        runtime_target: str | None = None,
    ) -> dict[str, Any]:
        """One-call ToolChain preflight: pins, traps, conflicts, Context7 docs IDs."""
        return client.preflight(task, ecosystem=ecosystem, runtime_target=runtime_target)

    def toolchain_search(
        q: str | None = None,
        ecosystem: str | None = None,
        limit: int = 5,
    ) -> dict[str, Any]:
        """Search verified engineering technologies in ToolChain."""
        return client.search(q, ecosystem=ecosystem, limit=limit)

    def toolchain_pin(id_or_name: str, license_policy: str = "no-copyleft") -> dict[str, Any]:
        """Get the verified version pin and manifest snippet for a package."""
        return client.pin(id_or_name, license_policy=license_policy)

    def toolchain_check(
        proposals: list[dict[str, Any]],
        license_policy: str = "no-copyleft",
    ) -> dict[str, Any]:
        """Run deterministic dependency firewall verdicts on proposed packages."""
        return client.check(proposals, license_policy=license_policy)

    return {
        "toolchain_preflight": toolchain_preflight,
        "toolchain_search": toolchain_search,
        "toolchain_pin": toolchain_pin,
        "toolchain_check": toolchain_check,
    }
