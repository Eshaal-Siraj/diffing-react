import React from "react";
import { useState } from "react";
function List() {
    const [items, setItems] = useState([
        { id: 1, name: "Apple" },
        { id: 2, name: "banana" },
        { id: 3, name: "oranges" },
        { id: 4, name: "mango" },
        { id: 5, name: "grapes" }

    ]);
    function removeItem(id) {
        setItems(items.filter(fruit => fruit.id !== id));
    }

    return (
        <div>
            <h3>Item list</h3>
            {items.map(fruit =>
            (<p key={fruit.id}>
                {fruit.name}
                <button onClick={() => removeItem(fruit.id)}>remove</button>
            </p>)
            )}
        </div>
    );
}
export default List;