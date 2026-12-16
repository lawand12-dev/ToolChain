# toolchain-sdk (Python)

Zero-dependency Python client and agent tool adapters for ToolChain REST v1 (`https://toolchain.run/api/v1`).

```python
from toolchain_sdk import ToolchainClient, to_openai_tools, to_anthropic_tools, execute_tool_call

client = ToolchainClient()
brief = client.preflight(task="Python FastAPI service with Postgres", ecosystem="python")
pin = client.pin("tech:pydantic")
verdicts = client.check([{"name": "pydantic", "version": "1.10.13"}])
```
