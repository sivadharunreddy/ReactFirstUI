const WomenCollection = (props) => {
    const{title,image1,image2,image3,image4,image5,image6,price1,price2,price3,price4,price5,price6}=props.ladiesFashion;
  return (
    <div className="collection-section">
      <h1>{title}</h1>
       <div className="bannerbox">
        <img src="assests/Untitled design.gif" alt="Banner" />
    </div>
  <div className="men-images">
    <div className="image-card">
     <img src={image1} alt={title} /> 
     <h1>{price1}</h1>
    </div>
    <div className="image-card">
     <img src={image2} alt={title} /> 
     <h1>{price2}</h1>
    </div>
    <div className="image-card">
     <img src={image3} alt={title} /> 
     <h1>{price3}</h1>
    </div>
    <div className="image-card">
     <img src={image4} alt={title} /> 
     <h1>{price4}</h1>
    </div>
    <div className="image-card">
     <img src={image5} alt={title} /> 
     <h1>{price5}</h1>
    </div>
    <div className="image-card">
     <img src={image6} alt={title} /> 
     <h1>{price6}</h1>
    </div>
     
    </div>
    
         </div>
         
    );
}
export default WomenCollection;