import "./Home.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import BehindTheScenes from "../../components/BehindTheScenes/BehindTheScenes";
import Testimonials from "../../components/Testimonials/Testimonials";

import Hero1 from "../../assets/images/home/hero1.jpg";
import Hero2 from "../../assets/images/home/hero2.jpg";
import Cake1 from "../../assets/images/home/cake1.jpg";
import Cake2 from "../../assets/images/home/cake2.jpg";
import Cake3 from "../../assets/images/home/cake3.jpg";
import Cake4 from "../../assets/images/home/cake4.jpg";
import Pastry1 from "../../assets/images/home/pastry1.jpg";
import Pastry2 from "../../assets/images/home/pastry2.jpg";
import Pastry3 from "../../assets/images/home/pastry3.jpg";
import Pastry4 from "../../assets/images/home/pastry4.jpg";

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    FiClock,
    FiPackage,
    FiMapPin
} from "react-icons/fi";

import { FaBicycle } from "react-icons/fa";

function Home() {
    useEffect(() => {

        const notifications =
            JSON.parse(
                localStorage.getItem(
                    "notifications"
                )
            ) || [];

        const offerExists =
            notifications.some(
                item =>
                    item.title ===
                    "Weekend Offer"
            );

        if (!offerExists) {

            notifications.unshift({
                id: Date.now(),

                type: "offer",

                title: "Weekend Offer",

                message:
                    "🎉 Flat 20% OFF on all Cakes this weekend!",

                time:
                    new Date().toLocaleString(),

                read: false,
            });

            localStorage.setItem(
                "notifications",
                JSON.stringify(
                    notifications
                )
            );
        }

    }, []);
    const cakes = [
        {
            id: "home-chocolate-truffle",
            name: "Chocolate Truffle",
            price: 850,
            image: Cake1,
        },
        {
            id: "home-red-velvet",
            name: "Red Velvet",
            price: 850,
            image: Cake2,
        },
        {
            id: "home-black-forest",
            name: "Black Forest",
            price: 850,
            image: Cake3,
        },
        {
            id: "home-pineapple",
            name: "Pineapple",
            price: 850,
            image: Cake4,
        },
    ];
    const pastries = [
        {
            id: 1,
            image: Pastry1,
            name: "Cupcakes",
        },
        {
            id: 2,
            image: Pastry2,
            name: "Brownies",
        },
        {
            id: 3,
            image: Pastry3,
            name: "Cheesecake",
        },
        {
            id: 4,
            image: Pastry4,
            name: "Macarons",
        },
    ];
    const navigate = useNavigate();
    const handleAddToCart = (product) => {
        const cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(
            (item) => item.id === product.id
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1,
            });
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        navigate("/checkout");
    };
    const images = [Hero1, Hero2];

    const [currentImage, setCurrentImage] =
        useState(0);

    useEffect(() => {

        const interval =
            setInterval(() => {

                setCurrentImage(
                    (prev) =>
                        (prev + 1) %
                        images.length
                );

            }, 3000);

        return () =>
            clearInterval(interval);

    }, []);

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section className="hero">

                <div className="hero-content">

                    <span className="hero-badge">
                        🍰 Premium Bakery
                    </span>

                    <h1>
                        Freshly Baked
                        <br />
                        Happiness
                        <br />
                        Delivered to Your
                        <br />
                        Door
                    </h1>

                    <p>
                        Experience the finest cakes
                        and pastries crafted with
                        love, premium ingredients,
                        and a touch of magic.
                        Perfect for every celebration.
                    </p>

                    <button
                        className="order-btn1"
                        onClick={() => navigate("/cake")}
                    >
                        Order Now
                    </button>

                </div>

                <div className="hero-image">

                    <div className="offer-tag">
                        Christmas offer 25%
                    </div>

                    <AnimatePresence mode="wait">

                        <motion.img
                            key={currentImage}
                            src={
                                images[currentImage]
                            }
                            alt="Cake"
                            className="slider-image"
                            initial={{
                                opacity: 0
                            }}
                            animate={{
                                opacity: 1
                            }}
                            exit={{
                                opacity: 0
                            }}
                            transition={{
                                duration: 0.8
                            }}
                        />

                    </AnimatePresence>

                </div>

            </section>
            {/* Cakes Section */}
            <section className="cakes-section">

                <h2>Our Signature Flavours</h2>

                <div className="cakes-grid">

                    <div className="cake-card">

                        <img
                            src="/src/assets/images/home/cake1.jpg"
                            alt="Chocolate Truffle"
                        />

                        <div className="cake-info">

                            <h3>Chocolate Truffle</h3>

                            <p>
                                Rich, dense chocolate layers
                                coated in a smooth ganache.
                            </p>

                            <h4>₹850</h4>

                            <button
                                onClick={() =>
                                    handleAddToCart({
                                        id: 1,
                                        name: "Chocolate Truffle",
                                        price: 850,
                                        image: Cake1,
                                    })
                                }
                            >
                                ADD TO CART
                            </button>

                        </div>

                    </div>

                    <div className="cake-card">

                        <img
                            src="/src/assets/images/home/cake2.jpg"
                            alt="Red Velvet"
                        />

                        <div className="cake-info">

                            <h3>Red Velvet</h3>

                            <p>
                                Rich, dense chocolate layers
                                coated in a smooth ganache.
                            </p>

                            <h4>₹850</h4>

                            <button
                                onClick={() =>
                                    handleAddToCart({
                                        id: 2,
                                        name: "Red Velvet",
                                        price: 850,
                                        image: Cake2,
                                    })
                                }
                            >
                                ADD TO CART
                            </button>

                        </div>

                    </div>

                    <div className="cake-card">

                        <img
                            src="/src/assets/images/home/cake3.jpg"
                            alt="Black Forest"
                        />

                        <div className="cake-info">

                            <h3>Black Forest</h3>

                            <p>
                                Rich, dense chocolate layers
                                coated in a smooth ganache.
                            </p>

                            <h4>₹850</h4>

                            <button
                                onClick={() =>
                                    handleAddToCart({
                                        id: 3,
                                        name: "Black Forest",
                                        price: 850,
                                        image: Cake3,
                                    })
                                }
                            >
                                ADD TO CART
                            </button>

                        </div>

                    </div>

                    <div className="cake-card">

                        <img
                            src="/src/assets/images/home/cake4.jpg"
                            alt="Pineapple"
                        />

                        <div className="cake-info">

                            <h3>Pineapple</h3>

                            <p>
                                Rich, dense chocolate layers
                                coated in a smooth ganache.
                            </p>

                            <h4>₹850</h4>

                            <button
                                onClick={() =>
                                    handleAddToCart({
                                        id: 4,
                                        name: "Pineapple",
                                        price: 850,
                                        image: Cake4,
                                    })
                                }
                            >
                                ADD TO CART
                            </button>

                        </div>

                    </div>

                </div>

            </section>
            {/* Delightful Pastries */}

            <section className="pastries-section">

                <h2>Delightful Pastries</h2>

                <div className="pastries-grid">

                    {pastries.map((item) => (

                        <div
                            className="pastry-card"
                            key={item.id}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                        </div>

                    ))}

                </div>

            </section>
            {/* Behind The Scenes */}
            <BehindTheScenes />

            {/* Delivery Section */}

            <section className="delivery-section">

                <div className="delivery-card">

                    <div className="delivery-left">

                        <h2>Freshness Delivered Quickly</h2>

                        <div className="delivery-list">

                            <div className="delivery-item">
                                <FiClock className="delivery-item-icon" />
                                <span>Fast delivery within 60 minutes</span>
                            </div>

                            <div className="delivery-item">
                                <FiPackage className="delivery-item-icon" />
                                <span>Safe and secure packaging</span>
                            </div>

                            <div className="delivery-item">
                                <FiMapPin className="delivery-item-icon" />
                                <span>Live order tracking</span>
                            </div>

                        </div>

                    </div>

                    <div className="delivery-right">
                        <FaBicycle className="delivery-bike" />
                    </div>

                </div>

            </section>
            <Testimonials />

            <Footer />
        </>
    );
}

export default Home;