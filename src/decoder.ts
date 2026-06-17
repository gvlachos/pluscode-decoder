import { OpenLocationCode, CodeArea } from "open-location-code";

// ── Types ────────────────────────────────────────────────────────────────────

interface DecodedLocation {
  plusCode: string;
  center: {
    latitude: number;
    longitude: number;
  };
  bounds: {
    latitudeLo: number;
    longitudeLo: number;
    latitudeHi: number;
    longitudeHi: number;
  };
  codeLength: number;
  precisionMeters: number;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Approximate side-length in metres for a given OLC code length.
 * Each base-20 pair shrinks the cell by a factor of 400.
 * At 10 characters the cell is ~14 m × 14 m at the equator.
 */
function approximatePrecisionMeters(codeLength: number): number {
  const precisionMap: Record<number, number> = {
    2: 2_000_000,
    4: 100_000,
    6: 5_000,
    8: 275,
    10: 14,
    11: 3.5,
  };
  return precisionMap[codeLength] ?? 14;
}

// ── Main function ────────────────────────────────────────────────────────────

/**
 * Decode a Google Plus Code (Open Location Code) into latitude / longitude.
 *
 * @param plusCode  A full OLC such as "8FW4V75V+8Q", or a short code like "9G8F+6W".
 * @param refLat    Reference latitude  – required only when plusCode is a short code.
 * @param refLng    Reference longitude – required only when plusCode is a short code.
 * @returns         DecodedLocation with center coords, bounding box, and precision.
 */
export function decodePlusCode(
  plusCode: string,
  refLat?: number,
  refLng?: number,
): DecodedLocation {
  // Cast to `any` because @types/open-location-code v1.0.1 incorrectly
  // declares these as static members; at runtime they are instance methods.
  const olc = new OpenLocationCode() as any;

  if (!olc.isValid(plusCode)) {
    throw new Error(`Invalid Plus Code: "${plusCode}"`);
  }

  // Short codes need a nearby reference location to recover the full code.
  let fullCode = plusCode;
  if (olc.isShort(plusCode)) {
    if (refLat === undefined || refLng === undefined) {
      throw new Error(
        `"${plusCode}" is a short code. ` +
          `Provide a reference latitude and longitude to decode it.`,
      );
    }
    fullCode = olc.recoverNearest(plusCode, refLat, refLng);
    console.log(`  ↳ Short code recovered to full code: ${fullCode}`);
  }

  const area: CodeArea = olc.decode(fullCode);

  return {
    plusCode: fullCode,
    center: {
      latitude: area.latitudeCenter,
      longitude: area.longitudeCenter,
    },
    bounds: {
      latitudeLo: area.latitudeLo,
      longitudeLo: area.longitudeLo,
      latitudeHi: area.latitudeHi,
      longitudeHi: area.longitudeHi,
    },
    codeLength: area.codeLength,
    precisionMeters: approximatePrecisionMeters(area.codeLength),
  };
}
