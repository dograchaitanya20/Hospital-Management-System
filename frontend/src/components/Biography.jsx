import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            ZeeCare Medical Institute is a premier healthcare institute located in
        Punjab, India. We are dedicated to providing exceptional medical
        services with compassion, integrity, and professionalism.
          </p>          
          <p>Our team consists of experienced doctors, skilled nurses, and
        healthcare professionals committed to delivering personalized care
        tailored to each patient’s needs. We believe in a holistic approach
        to health, focusing on both prevention and treatment.</p>
          <p>
            Equipped with modern facilities and state-of-the-art technology, we
        strive to ensure every patient receives the highest standard of care
        in a safe and welcoming environment.
          </p>
          <p>At ZeeCare Medical Institute, your health and well-being are our top
        priorities. We are passionate about advancing healthcare and guiding
        our patients on a journey toward optimal health and wellness.</p>
         
        </div>
      </div>
    </>
  );
};

export default Biography;
