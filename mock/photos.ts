import credits from "./photo-credits.json";
import type { Photo, Text } from "./types";

type Name = keyof typeof credits;

const captions: Record<Name, Text> = {
  cloud: { en: "A real AWS data center site in Oregon, USA.", ur: "AWS ka asli data center, Oregon, USA." },
  ec2: { en: "Real server racks. Your virtual server runs on machines like these.", ur: "Asli server racks. Aap ka virtual server aisi hi machines par chalta hai." },
  security: { en: "Entry gates check each person, like a security group checks traffic.", ur: "Gates har shakhs ko check karte hain, jaise security group traffic ko." },
  s3: { en: "Labelled shelves in a storage room. S3 does this for files.", ur: "Store room ki shelves. S3 files ke liye yahi karta hai." },
  billing: { en: "Check costs before they grow.", ur: "Kharcha barhne se pehle check karo." },
  cricket: { en: "Gaddafi Stadium, Lahore.", ur: "Gaddafi Stadium, Lahore." },
  gaming: { en: "A game controller.", ur: "Game controller." },
  cooking: { en: "Big pots in a busy kitchen.", ur: "Masroof kitchen mein bari degein." },
  business: { en: "Full shelves in a grocery store.", ur: "Grocery store ki bhari hui shelves." },
  library: { en: "The Rijksmuseum library in Amsterdam.", ur: "Amsterdam ki Rijksmuseum library." },
};

export const photo = (name: Name): Photo => ({ src: `/images/${name}.jpg`, caption: captions[name], credit: credits[name] });

export const ALL_PHOTOS: Photo[] = (Object.keys(credits) as Name[]).map(photo);
