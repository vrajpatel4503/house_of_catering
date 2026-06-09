import image1 from "../../public/gallerysection1.jpg";
import image2 from "../../public/gallerysection2.jpg";
import image3 from "../../public/gallerysection3.jpg";
import image4 from "../../public/gallerysection4.jpg";
import image5 from "../../public/gallerysection5.jpg";
import image6 from "../../public/gallerysection6.jpg";

export const galleryColumns = [
  [
    {
      id: 1,
      image: image1,
      height: "h-[483px]",
      width: "w-[413px]",
      imageClass: "object-cover",
    },
    {
      id: 2,
      image: image4,
      height: "h-[444px]",
      width: "w-[413px]",
      imageClass: "object-cover",
    },
  ],

  [
    {
      id: 3,
      image: image2,
      height: "h-[378px]",
      width: "w-[415px]",
      imageClass: "object-cover",
    },
    {
      id: 4,
      image: image5,
      height: "h-[552px]",
      width: "w-[414px]",
      imageClass: "object-contain scale-110",
      bg: "bg-black",
    },
  ],

  [
    {
      id: 5,
      image: image3,
      height: "h-[601px]",
      width: "w-[414px]",
      imageClass: "object-cover",
    },
    {
      id: 6,
      image: image6,
      height: "h-[329px]",
      width: "w-[413px]",
      imageClass: "object-cover object-left",
    },
  ],
];
