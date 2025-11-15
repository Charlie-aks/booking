type RoomGalleryProps = {
  image: string;
  title: string;
};

export default function RoomGallery({ image, title }: RoomGalleryProps) {
  // In a real application, you would have multiple images
  const images = [image, image, image, image, image];

  return (
    <div className="grid grid-cols-4 grid-rows-2 gap-2 h-96 auto-rows-fr">
      {/* Main large image */}
      <div className="col-span-2 row-span-2 rounded-lg overflow-hidden bg-gray-200">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Right side smaller images */}
      {images.slice(1, 5).map((img, index) => (
        <div
          key={index}
          className="rounded-lg overflow-hidden bg-gray-200 cursor-pointer"
        >
          <img
            src={img}
            alt={`${title} ${index + 2}`}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>
      ))}
    </div>
  );
}
