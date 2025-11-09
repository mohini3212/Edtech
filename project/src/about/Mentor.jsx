import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

export const Mentor = () => {
  const mentor = [
    {
      img: "/images/student1.jpg",
     name: "P. Rama Krishna",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
      info3: "Expert in Quant*",
      
    },
    {
      img: "/images/student2.jpg",
     name: "P. Rama Krishna",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
      info3: "Expert in Quant*",
      
    },
    {
      img: "/images/student3.jpg",
     name: "M. Sriram",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
      info3: "Expert in DI & Pure Math",
      
    },
    {
      img: "/images/student4.jpg",
     name: "Anish Madeti",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
     
      
    },
     {
      img: "/images/student5.jpg",
     name: "Jaya Chandra",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
     
      
    },
     {
      img: "/images/student6.jpg",
     name: "Paandu",
      info1: "B Tech, MBA (IIM U)",
      info2: "99.28%ile in CAT*",
     
      
    },
  ];

  return (
    <div className="container">
     <div className="heading margin-top">
        <h6 >Meet The Mentor's</h6>
                        <h2>Experts in giving the student the best start</h2>
        
                    </div>

      <Swiper
        spaceBetween={30}
        centeredSlides={false}
        slidesPerView={4}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className="mySwiper"
        breakpoints={{
          1200: { slidesPerView: 4 },
          1024: { slidesPerView: 4 },
          768: { slidesPerView: 2 },
          576: { slidesPerView: 2 },
          480: { slidesPerView: 1 },
          360: { slidesPerView: 1 },
        }}
      >
        {mentor.map((curElem, index) => {
          const { img, name, info1,info2,info3 } = curElem;
          return (
            <SwiperSlide key={index} className='mentor'>
              <div className="mentor-section">
                <img src={img} alt="mentor" />
                <h5>{name}</h5>
                <p>{info1}</p>
                <p>{info2}</p>
                <p>{info3}</p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};
