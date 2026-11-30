"""Compatibility import for running the API locally with Uvicorn."""

from vercel_backend.api_server import app

__all__ = ["app"]
