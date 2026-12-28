import type { Interest } from "@/shared/inputs";
import type { Photo } from "@/shared/types";

const CC0 = { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };

/** Shown next to the example that uses this interest. */
export const INTEREST_PHOTOS: Record<Interest, Photo> = {
  cricket: {
    src: "/images/cricket.jpg", alt: "Gaddafi Stadium, Lahore",
    credit: { ...CC0, title: "Gaddafi Stadium during PSL 2026", author: "PCB", page: "https://commons.wikimedia.org/wiki/File:Gaddafi_Stadium_during_PSL_2026.jpg" },
  },
  gaming: {
    src: "/images/gaming.jpg", alt: "A game controller",
    credit: { ...CC0, title: "New video game controller exposed", author: "author not named", page: "https://www.rawpixel.com/image/3298255/free-photo-image-playstation-game-controller-gaming-control" },
  },
  cooking: {
    src: "/images/cooking.jpg", alt: "Big pots in a busy kitchen",
    credit: { ...CC0, title: "Food Cook", author: "Timur Saglambilek", page: "https://stocksnap.io/photo/food-cook-1CB40GCIFG" },
  },
  business: {
    src: "/images/business.jpg", alt: "Full shelves in a grocery store",
    credit: {
      title: "Fredmeyer", author: "lyzadanger", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      page: "https://commons.wikimedia.org/wiki/File:Fredmeyer.jpg",
    },
  },
};
