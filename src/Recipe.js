import React, { useState } from 'react';
import style from './recipe.module.css'

const Recipe = ({ title, ingredients, calories, image, tags}) => {
  const [isOpened, setIsOpened] = useState(false);
    return(
        <div className={style.recipe}>
            <img style={{margin:"20px", maxWidth:"80%", width:"300px", height:"auto"}} src={image} alt={title} />
            <h1 style={{margin:"20px", textAlign:"center"}}>{title}</h1>
      <h3>{Math.round(calories)} Kcal per serving</h3>
    <div className="box">
      <div className="boxTitle" onClick={toggle}>
       <h3>Show ingredients</h3> 
      </div>
      {isOpened && (
        <div className="boxContent">
          <ul style={{margin:"15px"}}>
                {ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul> 
        </div>
      )}
    </div>
             <ul className="healthLabels">
                {tags.map(tag => (
                    <li key={tag} className="healthItems">{tag}</li>
                ))}
            </ul>
        </div>
    )
      function toggle() {
    setIsOpened(wasOpened => !wasOpened);
  }
}

export default Recipe
