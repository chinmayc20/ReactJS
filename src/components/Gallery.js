import React from "react";
import work1 from "../assets/work1.jpeg";
import work2 from "../assets/work2.jpeg";
import work3 from "../assets/work3.jpeg";
import work4 from "../assets/work4.jpeg";
import work5 from "../assets/work5.jpeg";
import work6 from "../assets/work6.jpeg";
import work7 from "../assets/work7.jpeg";
import work8 from "../assets/work8.jpeg";


const Gallery = () => {
  const images = [work1, work2, work3,work4,work5,work6,work7,work8]; // add more if needed

  return (
    <div className="section-card">
      <h2>Our Work</h2>

      <div className="gallery-grid">
        {images.map((img, i) => (
          <img key={i} src={img} alt={"work " + i} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
