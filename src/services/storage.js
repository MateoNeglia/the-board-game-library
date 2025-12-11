import { cloudinaryConfig } from "../plugins/cloudinary";

export async function uploadFile(filepath, file) {
  if (!file) throw new Error("No se proporcionó un archivo para subir.");

  const cloudName = cloudinaryConfig.cloudName;
  const uploadPreset = cloudinaryConfig.uploadPreset;
  if (!cloudName || !uploadPreset) throw new Error("Configuración de Cloudinary ausente");

  let folder = "";
  if (typeof filepath === "string" && filepath.includes("/")) {
    const parts = filepath.split("/");
    parts.pop();
    folder = parts.join("/");
  }

  const apiUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  if (folder) formData.append("folder", folder);

  const res = await fetch(apiUrl, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Error al subir");

  return data.secure_url;
}


export async function getFileURL(filepath) {
  return filepath;
}
