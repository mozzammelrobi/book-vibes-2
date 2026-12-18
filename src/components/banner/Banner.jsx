import React from "react";
import bannerImg from "../../assets/banner.png";

const Banner = () => {
  return (
    <div className="bg-[#F3F3F3] rounded-2xl min-h-[440px] flex flex-col md:flex-row items-center justify-between px-8 md:px-24 py-10 md:py-12">
      {/* Left Content */}
      <div className="space-y-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif leading-[1.4] text-black max-w-[550px]">
          Books to freshen up
          <br />
          your bookshelf
        </h1>

        <button className="bg-[#20BC0D] hover:bg-green-600 text-white font-bold px-6 py-4 rounded-lg">
          View The List
        </button>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0">
        <img
          src={bannerImg}
          alt="The Dating Playbook for Men"
          className="w-[180px] md:w-[210px] object-contain"
        />
      </div>
    </div>
  );
};

export default Banner;
