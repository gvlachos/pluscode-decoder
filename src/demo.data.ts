export const examples: Array<{
  label: string;
  code: string;
  refLat?: number;
  refLng?: number;
}> = [
  { label: "Eiffel Tower, Paris", code: "8FW4V75V+8Q" },
  { label: "Colosseum, Rome", code: "8FHJVFXP+WG" },
  { label: "Acropolis, Athens", code: "8G95WMG8+Q6" },
  {
    label: "Short code near Zürich (needs reference location)",
    code: "9G8F+6W",
    refLat: 47.5,
    refLng: 8.5,
  },
];
