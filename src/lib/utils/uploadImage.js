// utils/uploadImage.js
export const uploadToImgBB = async (file) => {
  const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY; // Apnar ImgBB API Key ekhane boshaben
  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    if (data.success) {
      return data.data.url; // Database-e save korar jonno direct URL
    } else {
      throw new Error("Image upload failed");
    }
  } catch (error) {
    console.error("Error uploading to ImgBB:", error);
    return null;
  }
};