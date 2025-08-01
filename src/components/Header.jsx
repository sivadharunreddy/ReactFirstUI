const Header =() => {
  return (
    <div className="header-section">
        <div className="left">
             <div className="title">
                <h1>Shopping Mall</h1>
            </div>
        </div>    
                <div className="center">
                    <ul>
                        <li>Women</li>
                        <li>Men</li>
                        <li>Children</li>     
                        <li>Beauty</li>
                    </ul>
                </div>
                <div className="search">
                    <input type="text" placeholder="Search for products, brands and more" />
                </div>
                    <div className="right">
                        <div className="singin">
                            Signin/ Signup
                        </div>
                        <div className="cart">
                            Cart
                    </div>
                
</div>
      
    </div>  
   
  );
}
export default Header;