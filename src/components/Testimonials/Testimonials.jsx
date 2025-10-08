import "./Testimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import PorfilePic1 from "../../img/profile1.jpg";
import PorfilePic2 from "../../img/profile2.jpg";
import PorfilePic3 from "../../img/profile3.jpg";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css";

const Testimonials = () => {
  const clients = [
    {
      img: PorfilePic1,
      review: `Lorem ipsum dolor sit amet, consectetur adipisicing 
        elit. Iusto, ducimus? Tempore, repellendus sunt odit
         dicta at natus harum eligendi fuga libero voluptatib
         us laborum dolor delectus nostrum officia! Consectet
         ur, eligendi excepturi.`,
    },
    {
      img: PorfilePic2,
      review: `Lorem ipsum dolor sit amet, consectetur adipisicing 
        elit. Iusto, ducimus? Tempore, repellendus sunt odit
         dicta at natus harum eligendi fuga libero voluptatib
         us laborum dolor delectus nostrum officia! Consectet
         ur, eligendi excepturi.`,
    },
    {
      img: PorfilePic3,
      review: `Lorem ipsum dolor sit amet, consectetur adipisicing 
        elit. Iusto, ducimus? Tempore, repellendus sunt odit
         dicta at natus harum eligendi fuga libero voluptatib
         us laborum dolor delectus nostrum officia! Consectet
         ur, eligendi excepturi.`,
    },
  ];

  return (
    <div className="t-wrapper" id="Testimonials">
      <div className="t-heading">
        <div className="t-head">
          <span>Clients always get</span>
          <span>Exceptional Work</span>
          <span>from me...</span>
        </div>

        <div
          className="blur  t-blur1"
          style={{ backgroundColor: "var(--purple)" }}
        ></div>
        <div
          className="blur  t-blur2"
          style={{ backgroundColor: "#62cbe094" }}
        ></div>
      </div>

      {/* slider */}

      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        pagination={{ clickable: true }}
      >
        {clients.map((ele, index) => (
          <SwiperSlide key={index}>
            <div className="testimonials">
              <img src={ele.img} alt="" />
              <span>{ele.review}</span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonials;
