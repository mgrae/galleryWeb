import Image from "next/image";
import { ImageItem } from "@/features/images/types";

export const ImageCard = ({ image }: { image: ImageItem }) => {
    return (
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg shadow-md bg-gray-100">
            <Image
                src={image.url}
                alt={image.id}
                fill
                className="object-cover"
                sizes="
  (min-width: 1280px) 16vw,
  (min-width: 1024px) 20vw,
  (min-width: 640px) 25vw,
  33vw
"                unoptimized
            />
        </div>
    );
};
