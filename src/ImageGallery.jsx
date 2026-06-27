import ImageCard from "./ImageCard";

const images = [
  {
    id: 1,
    image: "https://picsum.photos/id/1015/400/300",
    title: "Mountain",
    description: "Beautiful mountain view",
  },
  {
    id: 2,
    image: "https://picsum.photos/id/1016/400/300",
    title: "Beach",
    description: "Peaceful beach",
  },
  {
    id: 3,
    image: "https://picsum.photos/id/1018/400/300",
    title: "Forest",
    description: "Green forest",
  },
  {
    id: 4,
    image: "https://picsum.photos/id/1020/400/300",
    title: "Lake",
    description: "Beautiful lake",
  },
  {
    id: 5,
    image: "https://picsum.photos/id/1024/400/300",
    title: "Dog",
    description: "Cute dog",
  },
  {
    id: 6,
    image: "https://picsum.photos/id/1025/400/300",
    title: "Nature",
    description: "Amazing nature",
  },
  {
    id: 7,
    image: "https://picsum.photos/id/1025/400/300",
    title: "Nature",
    description: "Amazing nature",
  },
  {
    id: 8,
    image: "https://picsum.photos/id/1025/400/300",
    title: "Nature",
    description: "Amazing nature",
  },
];

function ImageGallery() {
  return (
    <>
      <h1>Dynamic Image Gallery</h1>

      <div className="gallery">
        {images.map((item) => (
          <ImageCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </>
  );
}

export default ImageGallery;