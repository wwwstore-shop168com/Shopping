import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import '../Style/Caresel.css'

const Caresal = () => {
  return (
    <div className="caresal">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="slide">
          <img src="https://i.pinimg.com/1200x/4c/7e/06/4c7e0641f4eb2746d6eefa4576ad696d.jpg" alt="" />
        </SwiperSlide>

        <SwiperSlide className="slide">
          <img src="https://i.pinimg.com/1200x/df/26/eb/df26eb392af8e7c4bbd2f655f82cf24c.jpg" alt="" />
        </SwiperSlide>

        <SwiperSlide className="slide">
          <img src="https://i.pinimg.com/1200x/c3/17/fe/c317fe85af5ff1bbd39cacf935a99763.jpg" alt="" />
        </SwiperSlide>

        <SwiperSlide className="slide">
          <img src="https://i.pinimg.com/1200x/38/8e/64/388e6440cb45dd4a9fd54f156b3e3c4f.jpg" alt="" />
        </SwiperSlide>

        <SwiperSlide className="slide">
          <img src="https://i.pinimg.com/736x/f8/ab/34/f8ab34ae44c01930a2888b33271c8ee4.jpg" alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}
export default Caresal
