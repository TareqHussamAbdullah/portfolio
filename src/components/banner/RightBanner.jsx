import React from 'react'
import { bannerImg } from "../../assets/index";

const RightBanner = () => {
  return (
    <div className="w-full lg:w-1/2 flex justify-center items-center relative ">
      <img
        className="w-[300px] h-[400px] lg:w-[500px] lg:h-[680px] z-10 "
        src={bannerImg}
        alt="bannerImg"
      />
      <div className="absolute bottom-0 w-[350px] h-[300px] lg:w-[500px] lg:h-[500px] bg-gradient-to-r from-[#1e2024] to-[#202327] flex justify-center items-center"
           style={{ boxShadow: '10px 10px 19px #1c1e22, -10px -10px 19px #262a2e' }}>
      </div>
    </div>
  );
}

export default RightBanner