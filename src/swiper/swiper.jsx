import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useState } from "react";
import { Pagination } from 'swiper/modules';
export default function Swipper({colors}) {
    let [colorChoose, setColorChoose] = useState(0);
  return (
    <>
      <Swiper className="mySwiper"
        slidesPerView={8}
        spaceBetween={0}
        centeredSlides={false}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {colors.map((color, ind) => (
          <SwiperSlide key={ind}>
            <div key={ind} className={`z-0 rounded-[50%] w-fit h-fit flex items-center justify-center ${colorChoose == ind ? 'bg-blue-700 ' : 'bg-transparent'}`} onClick={() => setColorChoose(ind)}>
              <div className={`w-10 h-10 rounded-[50%] m-1 ${color == "#ffffff" ? 'border-gray-300 border-2' : 'border-amber-50 border-3'}`} style={{ backgroundColor: color }}></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
