export type PhotoCategory = "Aviation" | "Wildlife" | "Birds" | "Topography" | "General";

export const PHOTO_CATEGORIES: PhotoCategory[] = ["Aviation", "Wildlife", "Birds", "Topography"];

export interface PhotoItem {
  id: string;
  title: string;
  category: PhotoCategory;
  location: string;
  description: string;
  instagramUrl: string;
  imageUrl?: string;
}

export const INSTAGRAM_PROFILE = {
  username: "mach2.83",
  profileUrl: "https://www.instagram.com/mach2.83/",
};
