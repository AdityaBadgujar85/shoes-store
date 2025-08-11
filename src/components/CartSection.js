import React, { useEffect, useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Classes from './CartSection.module.css'
function CartSection(props) {
    
   const [counter, setCounter] = useState([]);
   const [totalPrice,setTotalPrice]= useState(0);
   

const totalPriceFun = () => {
  let total = 0;

  for (let i = 0; i < props.cartItems.length; i++) {
    const item = props.cartItems[i];
    const count = counter[i] || 1;
    total += item.price * count;
  }

  setTotalPrice(total);
};

useEffect(() => {
  totalPriceFun();
}, [props.cartItems, counter]);

   useEffect(()=>{
    if(props.cartItems && props.cartItems.length>counter.length){
      const diff = props.cartItems.length - counter.length;
      const newCounter= [...counter,...Array(diff).fill(1)]
      setCounter(newCounter)

    }
   },[props.cartItems])
    const increament=(index)=>{
        const newCounter=[...counter]
        newCounter[index] +=1;
        setCounter(newCounter)
    }
    const decreament = (index) => {
  const newCounter = [...counter];

  if (newCounter[index] > 1) {
    newCounter[index] -= 1;
    setCounter(newCounter);
  } else {
  newCounter.splice(index, 1);       
  const newCart = [...props.cartItems];
  newCart.splice(index, 1);          
  setCounter(newCounter);
  props.setCartItems(newCart);
}

};

  return (
    <div style={{ marginTop: '6rem' , display:'flex', flexDirection:"column" , justifyContent:"left"}}>
      <h1>
        Cart <i className="bi bi-cart3" style={{ fontSize: '2rem', color: 'black' }}></i>
      </h1>
      {props.cartItems.length === 0 ? (
        <p className={Classes['cart-p']}>No items in cart.</p>
      ) : (
        <div>
          {props.cartItems.map((item, index) => (
            <div key={index} className={Classes.CartCard}>
              <img src={item.path} alt=''/>
              <div className={Classes.productTitle}>
                <p>{item.productTitle}</p>
                <div className={Classes.priceAndbutton}>
                    <p>₹{item.price}/-</p>
                    <div className={Classes.counterName}>
                        <button onClick={()=>decreament(index)}>-</button>
                        <p>{counter[index]}</p>
                        <button onClick={()=>increament(index)}>+</button>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <h6>Total Price: ₹{totalPrice}/-</h6>
    </div>
  );
}

export default CartSection;
