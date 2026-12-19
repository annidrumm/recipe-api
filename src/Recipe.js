import React, { useState } from 'react';
import style from './recipe.module.css';

const Recipe = ({ id, title, ingredients = [], calories, image, minutes, difficulty, servings, tags = [] }) => {
  const [isOpened, setIsOpened] = useState(false);
  const ingredientsId = `ingredients-${id}`;

  return (
    <article className={style.recipe}>
      <div className={style.imageWrap}>
        <img className={style.image} src={image} alt={title} loading="lazy" />
      </div>
      <div className={style.content}>
        <h3 className={style.title}>{title}</h3>
        <div className={style.details}>
          {Number.isFinite(minutes) && (
            <p className={style.detailRow}><span className={style.clock} aria-hidden="true" />
              <span>{minutes} min{difficulty ? ` · ${difficulty}` : ''}</span>
            </p>
          )}
          {Number.isFinite(calories) && (
            <p className={style.detailRow}><span className={style.nutritionIcon} aria-hidden="true">◇</span><span>{Math.round(calories)} kcal / serving</span></p>
          )}
          {Number.isFinite(servings) && (
            <p className={style.detailRow}><span className={style.servingsIcon} aria-hidden="true">◉</span><span>{servings} {servings === 1 ? 'serving' : 'servings'}</span></p>
          )}
        </div>
        <button type="button" className={style.ingredientsButton} aria-expanded={isOpened} aria-controls={ingredientsId} onClick={() => setIsOpened(open => !open)}>
          {isOpened ? 'Hide ingredients' : 'View ingredients'} <span className={style.arrow} aria-hidden="true">{isOpened ? '−' : '→'}</span>
        </button>
        <div id={ingredientsId} className={style.ingredientsPanel} hidden={!isOpened}>
          <h4>Ingredients</h4>
          <ul className={style.ingredients}>
            {ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)}
          </ul>
          {tags.length > 0 && <ul aria-label="Recipe tags" className={style.tags}>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        </div>
      </div>
    </article>
  );
};

export default Recipe;
