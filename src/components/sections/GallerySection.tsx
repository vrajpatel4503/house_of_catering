import { galleryColumns } from "@/constant/GalleryImage";
import Image from "next/image";

const GallerySection = () => {
  return (
    <section className="w-360 h-314 mx-auto">
      <div className="w-7xl mt-23 mx-20">
        <div className="w-130 h-40 mx-auto flex flex-col items-center">
          {/* TOP SMALL TITLE */}
          <div className="flex items-center mt-2 gap-6">
            <div className="w-14 h-[1px] bg-brown"></div>

            <p className="text-brown uppercase text-13-regular-infnut">Our Work</p>

            <div className="w-14 h-[1px] bg-brown"></div>
          </div>

          {/* MAIN HEADING */}
          <h1 className="text-37-bold text-center mt-8">
            <span className="text-37-bold text-orange">Gallery</span> of Moments
          </h1>

          {/* DESCRIPTION */}
          <p className="text-18-regular text-center text-brown mt-6">
            A glimpse into the House of Catering — where every event is a visual
            and culinary masterpiece
          </p>
        </div>

        {/*Image container  */}
        <div className="flex gap-5 h-237 w-7xl mt-15">
          {galleryColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-4">
              {column.map((item) => (
                <div
                  key={item.id}
                  className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${item.width} ${item.height} ${item.bg || ""}`}
                >
                  <Image
                    src={item.image}
                    alt="gallery"
                    fill
                    className={item.imageClass}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
