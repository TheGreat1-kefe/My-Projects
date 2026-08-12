

function UserCard() {
    return (
        <div className="user-card">
            <img src="https://www.saltytart.com/wp-content/uploads/media/02/3708728-grilled-steak-avocado-sandwich-recipe-saltytart.jpg" alt="Avocado Sandwich" />
            <h1>Avocado Sandwich</h1>
            <span className="tag tag-green">Avocado</span>
            <span className="tag tag-pink">Garlic</span>
            <span className="tag tag-orange">Craft Bread</span>
            <p>The top choice among all our customers, delicious, healthy and a part of an amazing breakfast</p>
            <p>Price: $15.00</p>
            <button>Add to Cart</button>
        </div>
    )
}

export default UserCard