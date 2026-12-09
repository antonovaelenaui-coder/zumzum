"""One-off generator for ZumZum brand color scales (OKLCH, gamut-clamped).
Base hex is pinned exactly at its step; other steps interpolate lightness."""
import json, math

def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def lin_to_srgb(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055

def hex_to_oklch(h):
    r, g, b = [srgb_to_lin(int(h[i:i+2], 16) / 255) for i in (1, 3, 5)]
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l, m, s = [x ** (1/3) for x in (l, m, s)]
    L = 0.2104542553*l + 0.7936177850*m - 0.0040720468*s
    a = 1.9779984951*l - 2.4285922050*m + 0.4505937099*s
    bb = 0.0259040371*l + 0.7827717662*m - 0.8086757660*s
    return L, math.hypot(a, bb), math.degrees(math.atan2(bb, a)) % 360

def oklch_to_rgb(L, C, H):
    a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + 0.3963377774*a + 0.2158037573*b) ** 3
    m = (L - 0.1055613458*a - 0.0638541728*b) ** 3
    s = (L - 0.0894841775*a - 1.2914855480*b) ** 3
    r = 4.0767416621*l - 3.3077115913*m + 0.2309699292*s
    g = -1.2684380046*l + 2.6097574011*m - 0.3413193965*s
    bl = -0.0041960863*l - 0.7034186147*m + 1.7076147010*s
    return r, g, bl

def to_hex(L, C, H):
    lo, hi = 0.0, C
    for _ in range(30):  # clamp chroma into sRGB gamut
        rgb = oklch_to_rgb(L, hi, H)
        if all(-1e-4 <= x <= 1 + 1e-4 for x in rgb): break
        mid = (lo + hi) / 2
        rgb_mid = oklch_to_rgb(L, mid, H)
        if all(-1e-4 <= x <= 1 + 1e-4 for x in rgb_mid): lo = mid
        else: hi = mid
        if hi - lo < 1e-4: hi = lo; break
    rgb = oklch_to_rgb(L, hi, H)
    return '#' + ''.join('%02X' % round(max(0, min(1, lin_to_srgb(max(0, x)))) * 255) for x in rgb)

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
L_TOP, L_BOTTOM = 0.975, 0.24

def liquid_scale(base, pin=400):
    L0, C0, H0 = hex_to_oklch(base)
    i0 = STEPS.index(pin)
    out = {}
    for i, st in enumerate(STEPS):
        if st == pin:
            out[str(st)] = base.upper(); continue
        if i < i0:
            t = i / i0
            L = L_TOP + (L0 - L_TOP) * t
            C = C0 * (0.18 + 0.82 * t ** 1.3)
        else:
            t = (i - i0) / (len(STEPS) - 1 - i0)
            L = L0 + (L_BOTTOM - L0) * t
            C = C0 * (1 - 0.45 * t)
        out[str(st)] = to_hex(L, C, H0)
    return out

def neutral_scale(pins, hue, chroma):
    # pins: {step: hex}; lightness interpolated between pinned steps
    pts = sorted((STEPS.index(s), hex_to_oklch(h)[0]) for s, h in pins.items())
    out = {}
    for i, st in enumerate(STEPS):
        if st in pins: out[str(st)] = pins[st].upper(); continue
        left = max([p for p in pts if p[0] < i], default=None)
        right = min([p for p in pts if p[0] > i], default=None)
        if left and right:
            t = (i - left[0]) / (right[0] - left[0]); L = left[1] + (right[1] - left[1]) * t
        elif left:
            L = left[1] - 0.06 * (i - left[0])
        else:
            L = right[1] + 0.03 * (right[0] - i)
        out[str(st)] = to_hex(L, chroma, hue)
    return out

liquids = {
    'ion': '#34E7FF', 'acid': '#C8FF2E', 'ember': '#FF8A3D',
    'magma': '#FF4D8D', 'volt': '#4D5BFF', 'mint': '#5CF29A',
}
brand = {k: liquid_scale(v) for k, v in liquids.items()}
brand['ink'] = neutral_scale({50: '#F4F2FF', 300: '#A9A6B8', 600: '#55525F', 900: '#121019'}, 292, 0.014)
brand['pearl'] = neutral_scale({50: '#F8F7F3', 100: '#F2F0EB', 900: '#2A2824'}, 90, 0.008)
# Extra steps 25 / 950 / 975, picked in OKLCH with the same hue and chroma as each scale
brand['ink'] = {'25': '#FBFAFF', **brand['ink'], '950': '#0C0B12', '975': '#09080E'}
brand['pearl'] = {'25': '#FDFCF9', **brand['pearl'], '950': '#201F1A', '975': '#171511'}
# Main neutral: pure Gray palette (25-700) plus a darker end (800-975) for dark UI
brand['gray'] = {
    '25': '#FCFCFC', '50': '#F7F7F7', '100': '#F2F2F2', '200': '#EDEDED', '300': '#E8E8E8',
    '400': '#E3E3E3', '500': '#DBDBDB', '600': '#C7C7C7', '700': '#8F8F8F', '800': '#5C5C5C',
    '900': '#3D3D3D', '950': '#262626', '975': '#171717',
}
print(json.dumps(brand, indent=1))
