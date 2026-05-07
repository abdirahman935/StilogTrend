import React, { useState, useEffect } from 'react';
import { products } from './Data';
import './index.css';

function Header({ cartCount, setView }) {
    return (
        <nav className="navbar">
            <div className="logo" onClick={() => setView('home')} style={{ cursor: 'pointer' }}>Stil & Trend</div>
            <div className="nav-links">
                <a href="#hjem" onClick={(e) => { e.preventDefault(); setView('home'); }}>Hjem</a>
                <a href="#handlekurv" onClick={(e) => { e.preventDefault(); setView('cart'); }} className="cart">
                    Handlekurv (<span id="cart-count">{cartCount}</span>)
                </a>
            </div>
        </nav>
    );
}

function ProductCard({ product, addToCart }) {
    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-price">{product.price} Kr</p>
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Legg i handlekurv</button>
            </div>
        </div>
    );
}

function Cart({ cart, removeFromCart, checkout }) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <main className="cart-section">
            <h2>Din Handlekurv</h2>
            <div className="cart-layout">
                <div className="cart-items">
                    {cart.length === 0 ? (
                        <p>Handlekurven din er tom.</p>
                    ) : (
                        cart.map((item) => (
                            <div className="cart-item" key={item.id}>
                                <img src={item.image} className="cart-item-img" alt={item.name} />
                                <div className="cart-item-info">
                                    <h4>{item.name} <span style={{ fontSize: '1rem', color: '#64748b', fontWeight: 'normal' }}>(x{item.quantity})</span></h4>
                                    <p>{item.price * item.quantity} Kr <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 'normal' }}>({item.price} Kr/stk)</span></p>
                                </div>
                                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Fjern</button>
                            </div>
                        ))
                    )}
                </div>
                
                <div className="cart-summary">
                    <h3>Sammendrag</h3>
                    <div className="summary-row">
                        <span>Totalt:</span>
                        <span id="cart-total">{total} Kr</span>
                    </div>
                    <button className="checkout-btn" onClick={checkout}>Gå til kassen</button>
                </div>
            </div>
        </main>
    );
}

function App() {
    const [view, setView] = useState('home');
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('react_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('react_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item => 
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
        alert(`${product.name} ble lagt til i handlekurven!`);
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const checkout = () => {
        if (cart.length === 0) {
            alert("Handlekurven er tom!");
            return;
        }
        alert("Takk for kjøpet! (Dette er et skoleprosjekt så ingen ekte penger ble trukket 😅)");
        setCart([]);
        setView('home');
    };

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div>
            <Header cartCount={cartCount} setView={setView} />
            
            {view === 'home' ? (
                <>
                    <section className="hero">
                        <div className="hero-content">
                            <h1>Ny Kolleksjon 2026</h1>
                            <p>Oppdag sesongens trender og finn din nye stil hos oss</p>
                            <a href="#produkter" className="btn">Utforsk Nå</a>
                        </div>
                    </section>

                    <main id="produkter" className="products-section">
                        <h2>Våre Bestselgere</h2>
                        <div className="product-grid">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} addToCart={addToCart} />
                            ))}
                        </div>
                    </main>
                </>
            ) : (
                <Cart cart={cart} removeFromCart={removeFromCart} checkout={checkout} />
            )}
            
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-col">
                        <h3>Stil & Trend</h3>
                        <p>Din destinasjon for moderne mote siden 2024. Vi tilbyr de nyeste trendene med fokus på kvalitet.</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Stil & Trend (Skoleprosjekt). Alle rettigheter reservert.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
