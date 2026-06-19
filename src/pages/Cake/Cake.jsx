import "./Cake.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../utils/cart";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Testimonials from "../../components/Testimonials/Testimonials";
import BehindTheScenes from "../../components/BehindTheScenes/BehindTheScenes";


import Banner1 from "../../assets/images/cake/banner1.jpg";
import Banner2 from "../../assets/images/cake/banner2.jpg";

import ChocolateTruffle from "../../assets/images/cake/chocolate-truffle.jpg";
import RedVelvet from "../../assets/images/cake/red-velvet.jpg";
import BlackForest from "../../assets/images/cake/black-forest.jpg";
import PineappleCake from "../../assets/images/cake/pineapple-cake.jpg";

import RedVelvetLayer from "../../assets/images/cake/red-velvet-layer.jpg";
import VanillaDelight from "../../assets/images/cake/vanilla-delight.jpg";
import ForestCherry from "../../assets/images/cake/forest-cherry.jpg";
import RainbowCake from "../../assets/images/cake/rainbow-cake.jpg";
import PartyCake1 from "../../assets/images/cake/party-cake1.jpg";
import PartyCake2 from "../../assets/images/cake/party-cake2.jpg";
function Cake() {
    const navigate = useNavigate();
    const [showModal, setShowModal] =
        useState(false);

    const [orderData, setOrderData] =
        useState({
            customerName: "",
            phone: "",
            eventType: "",
            cakeFlavor: "",
            cakeWeight: "",
            cakeShape: "",
            deliveryDate: "",
            cakeMessage: "",
            designImage: "",

            eggless: false,
            sugarFree: false,
            photoCake: false,
            extraChocolate: false,
        });
    const handleChange = (e) => {

        const { name, value } = e.target;

        setOrderData({
            ...orderData,
            [name]: value,
        });
    };
    const handleImageUpload = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = () => {

            setOrderData(prev => ({
                ...prev,
                designImage:
                    reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };
    const handleBookNowSubmit = (e) => {

        e.preventDefault();

        const orders =
            JSON.parse(
                localStorage.getItem(
                    "customCakeOrders"
                )
            ) || [];

        const bookingId =
            `CAKE-${Date.now()}`;

        const newOrder = {
            bookingId,

            orderType: "Custom Cake",

            ...orderData,

            status: "Pending",

            createdAt:
                new Date().toLocaleString(),
        };

        orders.push(newOrder);

        localStorage.setItem(
            "customCakeOrders",
            JSON.stringify(orders)
        );

        alert(
            `🎉 Booking Submitted Successfully!

Booking ID:
${bookingId}

Status:
Pending

Please save this Booking ID
for tracking your order.`
        );
        setShowModal(false);
    };
    const handleAddCart = (cake) => {
        addToCart({
            id: cake.id,
            name: cake.name,
            price: cake.price,
            image: cake.image,
        });

        navigate("/checkout");
    };


    const cakes = [
        {
            id: "cake-chocolate-truffle",
            image: ChocolateTruffle,
            name: "Chocolate Truffle",
            price: 850,
        },
        {
            id: "cake-red-velvet",
            image: RedVelvet,
            name: "Red Velvet",
            price: 950,
        },
        {
            id: "cake-black-forest",
            image: BlackForest,
            name: "Black Forest",
            price: 900,
        },
        {
            id: "cake-pineapple",
            image: PineappleCake,
            name: "Pineapple",
            price: 800,
        },
        {
            id: "cake-red-velvet-layer",
            image: RedVelvetLayer,
            name: "Red Velvet Cake",
            price: 1000,
        },
        {
            id: "cake-vanilla-delight",
            image: VanillaDelight,
            name: "Vanilla Delight",
            price: 850,
        },
        {
            id: "cake-forest-cherry",
            image: ForestCherry,
            name: "Black Forest Special",
            price: 1100,
        },
        {
            id: "cake-rainbow-celebration",
            image: RainbowCake,
            name: "Rainbow Celebration",
            price: 1200,
        },
    ];





    return (
        <>
            <Navbar />
                {/* Cake Hero Banner */}

                <section className="cake-hero">

                    <div className="cake-hero-container">

                        <div className="cake-image-card">

                            <img
                                src={Banner1}
                                alt="Elegant Cake"
                            />

                        </div>

                        <div className="cake-image-card">

                            <img
                                src={Banner2}
                                alt="Designer Cake"
                            />

                        </div>

                    </div>

                </section>

                {/* Cake Flavours */}

                <section className="cake-flavours">

                    <div className="cake-heading">

                        <h2>
                            The Cake Flavours
                        </h2>

                        <p>
                            Explore our curated selection
                            of handcrafted cakes baked
                            daily using premium ingredients.
                        </p>

                    </div>

                    <div className="cake-grid">

                        {cakes.map((cake) => (

                            <div
                                className="cake-card"
                                key={cake.id}
                            >

                                <img
                                    src={cake.image}
                                    alt={cake.name}
                                />

                                <div className="cake-content">

                                    <h3>
                                        {cake.name}
                                    </h3>

                                    <p>
                                        Rich, dense chocolate
                                        layers coated in a
                                        smooth ganache.
                                    </p>

                                    <h4>
                                        ₹{cake.price}
                                    </h4>

                                    <div className="cake-buttons">
                                        <button
                                            onClick={() => handleAddCart(cake)}
                                        >
                                            Order Now
                                        </button>
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </section>




                <Testimonials />
                {/* Behind The Scenes */}
                <BehindTheScenes />
                {/* Special Events Section */}

                <section className="special-events">

                    <div className="special-events-container">

                        <div className="special-images">

                            <img
                                src={PartyCake1}
                                alt="Birthday Cake"
                            />

                            <img
                                src={PartyCake2}
                                alt="Custom Cake"
                            />

                        </div>

                        <div className="special-content">

                            <div className="event-badge">
                                🎉 Special Events
                            </div>

                            <h2>
                                We accept birthday party &
                                <br />
                                orders
                            </h2>

                            <p>
                                Make your celebrations unforgettable
                                with our exquisite range of custom cakes.
                                From intimate birthdays to grand gatherings,
                                we bring your sweet visions to life.
                            </p>

                            <ul>

                                <li>
                                    ✓ Customized Birthday Cakes
                                </li>

                                <li>
                                    ✓ Unique Themed Designs
                                </li>

                                <li>
                                    ✓ Bulk Party Orders &
                                    Dessert Tables
                                </li>

                            </ul>

                            <button
                                className="book-now-btn"
                                onClick={() =>
                                    setShowModal(true)
                                }
                            >
                                Book Now
                            </button>

                        </div>

                    </div>

                </section>
            
            {showModal && (

                <div className="order-overlay">

                    <div className="order-modal">

                        <button
                            className="close-btn"
                            onClick={() => setShowModal(false)}
                        >
                            ✕
                        </button>

                        <h2>Custom Cake Booking</h2>

                        <form onSubmit={handleBookNowSubmit}>

                            <input
                                type="text"
                                name="customerName"
                                placeholder="Customer Name"
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                onChange={handleChange}
                                required
                            />

                            <select
                                name="eventType"
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Event Type
                                </option>

                                <option>Birthday</option>
                                <option>Wedding</option>
                                <option>Anniversary</option>
                                <option>Corporate Event</option>
                            </select>

                            <select
                                name="cakeFlavor"
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Cake Flavor
                                </option>

                                {cakes.map((cake) => (
                                    <option
                                        key={cake.id}
                                        value={cake.name}
                                    >
                                        {cake.name}
                                    </option>
                                ))}
                            </select>

                            <select
                                name="cakeWeight"
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Cake Weight
                                </option>

                                <option>0.5 Kg</option>
                                <option>1 Kg</option>
                                <option>2 Kg</option>
                                <option>3 Kg</option>
                                <option>5 Kg</option>
                            </select>

                            <select
                                name="cakeShape"
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Cake Shape
                                </option>

                                <option>Round</option>
                                <option>Square</option>
                                <option>Heart</option>
                                <option>Rectangle</option>
                            </select>

                            <input
                                type="date"
                                name="deliveryDate"
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="cakeMessage"
                                placeholder="Message On Cake"
                                onChange={handleChange}
                            />

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                            />

                            <div className="special-options">

                                <label>
                                    <input type="checkbox" />
                                    Eggless
                                </label>

                                <label>
                                    <input type="checkbox" />
                                    Sugar Free
                                </label>

                                <label>
                                    <input type="checkbox" />
                                    Photo Cake
                                </label>

                                <label>
                                    <input type="checkbox" />
                                    Extra Chocolate
                                </label>

                            </div>

                            <button
                                type="submit"
                                className="submit-order"
                            >
                                Submit Booking
                            </button>

                        </form>

                    </div>

                </div>

            )}
            <Footer />
        </>
    );
}

export default Cake;