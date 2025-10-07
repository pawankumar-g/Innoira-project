import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./StateBanner.css";

const services = [
  {
    title: "Automation Excellence",
    img: "photo1.jpeg",
  },
  {
    title: "Digital Development",
    img: "photo2.jpeg",
  },
  {
    title: "Managed IT Services",
    img: "photo3.jpeg",
  },
  {
    title: "Cloud Transformation",
    img: "photo4.jpeg",
  },
  {
    title: "Cybersecurity Solutions",
    img: "photo5.jpeg",
  },
];

const StateBanner = () => {
  return (
    <section className="state-banner">
      <div className="banner-top">
        <span className="banner-tag">Human-Centered IT Innovation</span>
        <h2 className="banner-title">Our Services</h2>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={3}
        loop
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="service-swiper"
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <div className="service-card">
              <img
                src={service.img}
                alt={service.title}
                className="service-img"
              />
              <h3 className="service-title">{service.title}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="banner-button">
        <button className="view-btn">View more Services</button>
      </div>
    </section>
  );
};

export default StateBanner;
