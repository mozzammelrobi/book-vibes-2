import React from "react";
import Banner from "../components/banner/Banner";
import AllBooks from "../components/allBooks/AllBooks";

const Home = () => {
  return (
    <div>
      <div className="mt-[50px] mb-[100px]">
        <Banner />
      </div>
      <AllBooks />
    </div>
  );
};

export default Home;
