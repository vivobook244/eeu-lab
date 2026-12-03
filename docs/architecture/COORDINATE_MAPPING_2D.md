# 2D Coordinate and Scale Mapping

**Status:** Engineering baseline  
**Phase:** 5.3 — Implement 2D coordinate and scale mapping  
**Last reviewed:** 2026-12-03

## 1. Coordinate spaces

The Visualization layer maps a two-dimensional world point measured in metres to a screen point
measured in pixels.

- World coordinates use `xM` and `yM` in metres.
- Screen coordinates use `xPx` and `yPx` in CSS pixels.
- The mapping origin identifies the screen pixel corresponding to world coordinate `(0, 0)`.
- One positive, uniform `pixelsPerMeter` scale is applied to both axes to preserve proportions.

## 2. Axis direction

Axis orientation is explicit in the mapping configuration:

- `positiveXDirection` is either `right` or `left`.
- `positiveYDirection` is either `up` or `down`.

The mapper does not silently assume that screen y increases downward or that world y increases
upward. The experiment/view chooses the orientation when creating the mapper.

## 3. Transform equations

Let (s) be pixels per metre, (o_x) and (o_y) be the screen origin, and (d_x,d_y) be
direction signs ((+1) or (-1)) selected by the axis-direction fields.

[
x_{px}=o_x+d_xsx_m
]

[
y_{px}=o_y+d_ysy_m
]

The inverse mapping is:

[
x_m=\frac{x_{px}-o_x}{d_xs}
]

[
y_m=\frac{y_{px}-o_y}{d_ys}
]

No rounding is performed. The renderer decides when pixel coordinates should be rounded for
rasterization.

## 4. Validation and boundaries

- Origins must be finite numbers; negative pixel origins are allowed.
- `pixelsPerMeter` must be finite and strictly positive.
- Axis directions must be one of the documented literal values.
- Input world/screen coordinates must be finite.
- A non-finite transformed result returns a field-specific issue instead of leaking infinity or NaN.
- The mapping is immutable after creation.

The mapper does not own viewport dimensions, responsive resizing, device-pixel ratio, camera
behavior, pan, zoom, or Canvas/SVG drawing. The caller supplies a new mapping when viewport geometry
changes. The Visualization layer consumes simulation snapshots but never calculates the physical
model.
