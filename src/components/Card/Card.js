import "./Card.css";
import { useState } from "react";


const Card = ({ name }) => {
    const [check, setCheck] = useState(false);
    const handleCheck= (e) => {
    setCheck(check? false : true);
  };
    if (check) {
      return(
        <div className="card check">
          
          <input type="checkbox" checked onClick={handleCheck}/>
          <p>{name}</p>
        </div>

      )
    }else{
      return (
        <div className="card ">
              
              <input type="checkbox"  onClick={handleCheck}/>
              <p>{name}</p>
        </div>
      );

    }
};

export default Card;
