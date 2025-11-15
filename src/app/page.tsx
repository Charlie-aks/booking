import SearchBar from "@/features/search/SearchBar";
import RoomCard from "@/features/rooms/components/RoomCard";
import { Room } from "@/features/rooms/types";

export default function HomePage() {
  const hoChiMinhRooms: Room[] = [
    {
      id: 1,
      title: "Phòng tại Thành phố Hồ Chí Minh",
      location: "Quận 1, TP.HCM",
      price: 1200000,
      image: "/room1.jpg",
      rating: 4.83,
      reviews: 42,
    },
    {
      id: 2,
      title: "Căn hộ tại Thành phố Hồ Chí Minh",
      location: "Quận 3, TP.HCM",
      price: 950000,
      image: "/room2.jpg",
      rating: 4.92,
      reviews: 28,
    },
    {
      id: 3,
      title: "Phòng chung tại Thành phố Hồ Chí Minh",
      location: "Quận 5, TP.HCM",
      price: 750000,
      image: "/room3.jpg",
      rating: 4.71,
      reviews: 15,
    },
    {
      id: 4,
      title: "Căn hộ tại Thành phố Hồ Chí Minh",
      location: "Tân Bình, TP.HCM",
      price: 1050000,
      image: "/room4.jpg",
      rating: 4.87,
      reviews: 52,
    },
    {
      id: 1,
      title: "Phòng tại Thành phố Hồ Chí Minh",
      location: "Quận 7, TP.HCM",
      price: 1100000,
      image: "/room1.jpg",
      rating: 4.88,
      reviews: 35,
    },
    {
      id: 2,
      title: "Villa gần Thành phố Hồ Chí Minh",
      location: "Biên Hòa, TP.HCM",
      price: 2250000,
      image: "/room2.jpg",
      rating: 4.93,
      reviews: 68,
    },
  ];

  const seoulRooms: Room[] = [
    {
      id: 1,
      title: "Đôi khách tại Seoul",
      location: "Gangnam",
      price: 850000,
      image: "/room1.jpg",
      rating: 4.85,
      reviews: 45,
    },
    {
      id: 2,
      title: "Phòng tại Seoul",
      location: "Jongno",
      price: 950000,
      image: "/room2.jpg",
      rating: 4.72,
      reviews: 32,
    },
    {
      id: 3,
      title: "Căn hộ tại Seoul",
      location: "Mapo",
      price: 1100000,
      image: "/room3.jpg",
      rating: 4.81,
      reviews: 58,
    },
    {
      id: 4,
      title: "Villa tại Seoul",
      location: "Songpa",
      price: 1350000,
      image: "/room4.jpg",
      rating: 4.89,
      reviews: 74,
    },
    {
      id: 1,
      title: "Phòng ngủ tại Seoul",
      location: "Gangbuk",
      price: 780000,
      image: "/room1.jpg",
      rating: 4.76,
      reviews: 28,
    },
    {
      id: 2,
      title: "Căn hộ tiện nghi tại Seoul",
      location: "Seocho",
      price: 1200000,
      image: "/room2.jpg",
      rating: 4.91,
      reviews: 62,
    },
  ];

  return (
    <main className="bg-white">
      {/* Search Bar - now integrated into navbar */}
      <SearchBar />

      {/* Room Sections */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Section 1 - Hồ Chí Minh */}
        <section className="py-12 border-b border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Nơi lưu trú được ưa chuộng tại Hồ Chí Minh
            </h2>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium text-sm">
              Xem thêm →
            </a>
          </div>

          <div className="overflow-x-auto scrollbar-hide -mx-6 px-6">
            <div className="flex gap-5 pb-4 w-max">
              {hoChiMinhRooms.map((room, idx) => (
                <div key={idx} className="w-52 flex-shrink-0">
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2 - Seoul */}
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Còn phòng tại Seoul vào tháng tới
            </h2>
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium text-sm">
              Xem thêm →
            </a>
          </div>

          <div className="overflow-x-auto scrollbar-hide -mx-6 px-6">
            <div className="flex gap-5 pb-4 w-max">
              {seoulRooms.map((room, idx) => (
                <div key={idx} className="w-52 flex-shrink-0">
                  <RoomCard room={room} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
