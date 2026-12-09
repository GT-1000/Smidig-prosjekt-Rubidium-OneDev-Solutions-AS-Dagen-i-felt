export const MAX_PHOTOS = 3;

export async function compressImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Velg en gyldig bildefil.");
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error("Bildet kan ikke være større enn 15 MB.");
  }

  const imageUrl = URL.createObjectURL(file);

  try {
    const image = new Image();
    image.src = imageUrl;
    await image.decode();

    const maxSize = 1200;

    const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Bildet kunne ikke behandles.");
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.8, 0.65, 0.5, 0.35]) {
      const compressed = canvas.toDataURL("image/jpeg", quality);

      if (
        compressed.startsWith("data:image/jpeg;base64,") &&
        compressed.length <= 240000
      ) {
        return compressed;
      }
    }

    throw new Error("Bildet kunne ikke komprimeres tilstrekkelig.");
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
