import './ProductCard.css';
import { useState } from "react";

function ProductCard() {
    return (
        <div className="card container">
            <div className="info">
                <h2>Прокат городских велосипедов</h2>
                <p>Цена за 1 час: <span id="bike-price"></span> рублей</p>
                <p className="choice-hours">Выберите количество часов аренды:</p>
            </div>

            <div className="buttons">
                <button id="minus" className="counter-btn">-</button>
                <span id="count" className="counter-value">0</span>
                <button id="plus" className="counter-btn">+</button>
            </div>

            <div className="sale" hidden>
                <p className="sale-title">Применена скидка <span className="sale-percent">20%</span></p>
                <p className="small-text">(Не распространяется на аренду защитного шлема)</p>
            </div>

            <div className="helmet-choice">
                <label htmlFor="helmet" className="helmet-title">Защитный шлем
                    <input type="checkbox" id="helmet"/>
                </label>
                <p className="small-text">(Фиксированная доплата <span id="helmet-price"></span> рублей ко всему заказу)
                </p>
            </div>

            <div className="total-price">
                <p>К оплате: <strong id="total-price"></strong> рублей</p>
            </div>

            <button type="button" id="reset">Сбросить настройки</button>
        </div>
    )
}

export default ProductCard;