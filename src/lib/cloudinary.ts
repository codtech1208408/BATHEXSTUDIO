const cloudName =
  (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined) || 'vgjn30lf';
const uploadPreset =
  (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined) ||
  'bathex_unsigned';

/**
 * Uploads an image File to Cloudinary using an unsigned upload preset.
 * Falls back to a local object URL if the preset is not yet configured in Cloudinary
 * or if the network is unavailable, so the UI remains responsive.
 */
export async function uploadImageToCloudinary(
  file: File,
  folder = 'bathex-studio'
): Promise<string> {
  const localPreview = URL.createObjectURL(file);

  if (!cloudName) {
    console.warn('Cloudinary cloud name missing; using local preview URL.');
    return localPreview;
  }

  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', folder);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      console.warn(
        `Cloudinary upload failed (${res.status}). Ensure unsigned preset "${uploadPreset}" exists in Cloudinary Settings -> Upload -> Upload Presets. Falling back to local preview.`,
        errText
      );
      return localPreview;
    }

    const data = (await res.json()) as { secure_url?: string };
    return data.secure_url || localPreview;
  } catch (err) {
    console.warn('Cloudinary upload error; using local preview URL.', err);
    return localPreview;
  }
}
