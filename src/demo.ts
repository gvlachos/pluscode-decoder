import { decodePlusCode } from "./decoder";
import { examples } from "./demo.data";

// ── Demo ─────────────────────────────────────────────────────────────────────

console.log("═".repeat(60));
console.log("  Google Plus Code → Latitude / Longitude Decoder");
console.log("═".repeat(60));

for (const example of examples) {
  try {
    console.log(`\n📍 ${example.label}`);
    console.log(`   Plus Code : ${example.code}`);

    const result = decodePlusCode(example.code, example.refLat, example.refLng);

    console.log(
      `   latlong  : ${result.center.latitude.toFixed(7)}, ${result.center.longitude.toFixed(7)}`,
    );
    console.log(
      `   Precision : ±${result.precisionMeters} m  (code length ${result.codeLength})`,
    );
    console.log(
      `   Bounds SW : [${result.bounds.latitudeLo.toFixed(6)}, ${result.bounds.longitudeLo.toFixed(6)}]`,
    );
    console.log(
      `   Bounds NE : [${result.bounds.latitudeHi.toFixed(6)}, ${result.bounds.longitudeHi.toFixed(6)}]`,
    );
  } catch (err) {
    console.error(`   ❌ Error: ${(err as Error).message}`);
  }
}

console.log("\n" + "═".repeat(60));
