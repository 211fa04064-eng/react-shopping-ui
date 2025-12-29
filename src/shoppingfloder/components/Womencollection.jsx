import React from 'react'

const Womencollection = (props) => {
      const {title,image1,image2,image3,image4,image5}=props.ladiesFashion;

  return (
 <div className='collectionsection'>
      <h2>{title}</h2>
       <div className='bannerbox'>
          <img src="Woman/6.jpg" alt="Woman" />
        </div>
      <div className='menImages'>
        <img src={image1} alt="" />
        <img src={image2} alt="" />
        <img src={image3} alt="" />
        <img src={image4} alt="" />
        <img src={image5} alt="" />
        <img src={image5} alt="" />

      </div>
</div> 
     )
}

export default Womencollection