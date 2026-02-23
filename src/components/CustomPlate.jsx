import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import './CustomPlate.css';

const MAX_ITEMS = 6;
const BOX_PRICE = 35.00;

const CustomPlate = () => {
    const [plateItems, setPlateItems] = useState([]);
    const { addToCart, setIsCartOpen } = useCart();
    const { products, loading } = useProducts();

    const handleAddItem = (product) => {
        if (plateItems.length < MAX_ITEMS) {
            setPlateItems([...plateItems, product]);
        }
    };

    const handleRemoveItem = (index) => {
        const newItems = [...plateItems];
        newItems.splice(index, 1);
        setPlateItems(newItems);
    };

    const handleAddBoxToCart = () => {
        if (plateItems.length === 0) return;

        const itemCounts = {};
        plateItems.forEach(item => {
            itemCounts[item.name] = (itemCounts[item.name] || 0) + 1;
        });
        const descriptionStr = Object.entries(itemCounts)
            .map(([name, count]) => `${count}x ${name}`)
            .join(', ');

        const customBoxProduct = {
            id: `custom-box-${Date.now()}`,
            name: "Custom Premium Box",
            price: BOX_PRICE,
            description: `Mixed Selection: ${descriptionStr}`,
            category: "Custom Box",
            image: "/logo.png"
        };

        addToCart(customBoxProduct);
        setPlateItems([]);
        setIsCartOpen(true);
    };

    const renderSlots = () => {
        const slots = [];
        for (let i = 0; i < MAX_ITEMS; i++) {
            const item = plateItems[i];
            if (item) {
                slots.push(
                    <div key={i} className="plate-slot filled" onClick={() => handleRemoveItem(i)}>
                        <img src={item.image} alt={item.name} />
                        <div className="slot-overlay">
                            <span>Remove</span>
                        </div>
                    </div>
                );
            } else {
                slots.push(
                    <div key={i} className="plate-slot empty">
                        <span>Slot {i + 1}</span>
                    </div>
                );
            }
        }
        return slots;
    };

    return (
        <section className="custom-plate-section" id="custom-plate">
            <div className="container">
                <h2 className="section-title" data-aos="fade-up">Build Your Custom Box</h2>
                <p className="custom-plate-subtitle" data-aos="fade-up" data-aos-delay="100">
                    Curate your own premium 6-piece selection box for a flat rate of ${BOX_PRICE.toFixed(2)}.
                    Select from our finest assortment below.
                </p>

                <div className="custom-plate-container">

                    <div className="plate-choices" data-aos="fade-right">
                        <h3>Select Sweets</h3>
                        <div className="choices-grid">
                            {!loading && products.map((product) => (
                                <div
                                    key={product.id}
                                    className={`choice-item ${plateItems.length >= MAX_ITEMS ? 'disabled' : ''}`}
                                    onClick={() => handleAddItem(product)}
                                >
                                    <img src={product.image} alt={product.name} />
                                    <div className="choice-info">
                                        <h4>{product.name}</h4>
                                    </div>
                                    <div className="add-icon">+</div>
                                </div>
                            ))}
                            {loading && <p>Loading sweets...</p>}
                        </div>
                    </div>

                    <div className="plate-builder" data-aos="fade-left">
                        <h3>Your Premium Box</h3>
                        <div className="box-visualizer">
                            {renderSlots()}
                        </div>

                        <div className="box-summary">
                            <div className="box-status">
                                {plateItems.length === MAX_ITEMS ? (
                                    <span style={{ color: "var(--secondary-color)", fontWeight: "bold" }}>Box is Full! Ready to add.</span>
                                ) : (
                                    <span>{plateItems.length} / {MAX_ITEMS} Pieces Selected</span>
                                )}
                            </div>
                            <button
                                className={`btn-add-box ${plateItems.length === 0 ? 'disabled' : ''}`}
                                onClick={handleAddBoxToCart}
                                disabled={plateItems.length === 0}
                            >
                                Add Box to Cart • ${BOX_PRICE.toFixed(2)}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CustomPlate;
