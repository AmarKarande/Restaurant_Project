import React from "react";

import { SubHeading } from "../../components";
import { images } from "../../constants";
import "./Header.css";

const Header = () => (
  <div
    className="app__header app__wrapper section__padding"
    id="home"
    // style={{ backgroundColor: "#8967B3" }}
  >
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour- vegeterian food  " />

      <h1 className="app__header-h1">Key To Find Food Menu</h1>
      <p className="p__opensans" style={{ margin: "2rem 0" }}>
        Discover a world of vibrant vegetarian flavors! Indulge in a
        thoughtfully curated selection of wholesome and delicious plant-based
        dishes. From fresh, zesty appetizers to hearty, satisfying mains, let
        your taste buds embark on a delightful vegetarian journey!{" "}
      </p>
      <button type="button" className="custom__button">
        Explore Menu
      </button>
    </div>

    <div className="app__wrapper_img ">
      <img src={images.welcome} alt="header_img" />
    </div>
  </div>
);

export default Header;
