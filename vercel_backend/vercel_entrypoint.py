"""ASGI entrypoint for the lightweight Vercel API deployment."""

from api_server import app

# The local dashboard can build this endpoint from large raster files. Those
# files and their geospatial dependencies are intentionally not part of the
# serverless API bundle; the dashboard already serves its pre-rendered frames.
app.router.routes[:] = [
    route
    for route in app.router.routes
    if getattr(route, "path", None) != "/api/landcover/map-timeline"
]
