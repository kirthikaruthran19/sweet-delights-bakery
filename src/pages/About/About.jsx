import "./About.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { FiShield } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
import { FiHeart } from "react-icons/fi";

import BakeryStory from "../../assets/images/about/bakery-story.jpg";
import Chef1 from "../../assets/images/team/chef1.jpg";
import Chef2 from "../../assets/images/team/chef2.jpg";
import Chef3 from "../../assets/images/team/chef3.jpg";


function About() {
    const bakers = [
        {
            id: 1,
            image: Chef1,
            name: "Chef Isabella",
            role: "Head Pastry Chef",
            description:
                "With 15 years of experience in French patisseries, Isabella leads our team with visionary flavor combinations.",
        },
        {
            id: 2,
            image: Chef2,
            name: "Rahul Sharma",
            role: "Master Chocolatier",
            description:
                "A perfectionist at heart, Rahul ensures every truffle and brownie has the perfect rich, fudgy texture.",
        },
        {
            id: 3,
            image: Chef3,
            name: "Mei Lin",
            role: "Lead Cake Decorator",
            description:
                "Mei brings cakes to life with her incredible piping skills and eye for stunning, modern aesthetic details.",
        },
    ];
    const navigate = useNavigate();

    return (
        <>
            <Navbar />
           
                <section className="about-hero">

                    <div className="about-container">

                        <div className="about-left">

                            <div className="story-badge">
                                📖 Our Story
                            </div>

                            <h1>
                                Crafting Sweet
                                <br />
                                Memories Since
                                <br />
                                2010
                            </h1>

                            <p>
                                What started as a small home kitchen experiment has
                                blossomed into the city's most loved premium bakery.
                                At Sweet Delights, we believe that every cake tells a
                                story and every pastry holds a piece of magic.
                            </p>

                            <p>
                                Our founder, guided by a passion for authentic flavors
                                and artistic presentation, built this bakery on one
                                simple principle: never compromise on quality. Today,
                                that principle still guides everything we do.
                            </p>

                        </div>

                        <div className="about-right">

                            <img
                                src={BakeryStory}
                                alt="Sweet Delights Bakery"
                            />

                        </div>

                    </div>

                </section>


                {/* Values Section */}

                <section className="values-section">

                    <div className="values-header">

                        <h2>What We Stand For</h2>

                        <p>
                            Our commitment to excellence goes beyond just baking.
                            It's about delivering a truly premium, hygienic,
                            and unforgettable experience.
                        </p>

                    </div>

                    <div className="values-grid">

                        <div className="value-card">

                            <div className="value-icon">
                                <HiOutlineSparkles />
                            </div>

                            <h3>Premium Ingredients</h3>

                            <p>
                                We source only the finest chocolates,
                                freshest farm fruits, and purest vanilla
                                to ensure every bite is bursting with
                                authentic flavor.
                            </p>

                        </div>

                        <div className="value-card">

                            <div className="value-icon">
                                <FiShield />
                            </div>

                            <h3>Uncompromised Hygiene</h3>

                            <p>
                                Baked in a spotless, modern kitchen.
                                We follow rigorous safety and sanitization
                                standards because your health is our priority.
                            </p>

                        </div>

                        <div className="value-card">

                            <div className="value-icon">
                                <FiHeart />
                            </div>

                            <h3>Baked with Love</h3>

                            <p>
                                Our team of expert chefs pours their
                                heart and soul into every recipe,
                                ensuring each creation is as beautiful
                                as it is delicious.
                            </p>

                        </div>

                    </div>

                </section>
                {/* Team Section */}

                <section className="team-section">

                    <div className="team-header">

                        <h2>Meet Our Master Bakers</h2>

                        <p>
                            The talented hands and creative minds behind your favorite sweet delights.
                        </p>

                    </div>

                    <div className="team-grid">

                        {bakers.map((baker) => (
                            <div className="team-card" key={baker.id}>

                                <img
                                    src={baker.image}
                                    alt={baker.name}
                                    className="team-image"
                                />

                                <h3>{baker.name}</h3>

                                <span>{baker.role}</span>

                                <p>{baker.description}</p>

                            </div>
                        ))}

                    </div>

                </section>
                {/* CTA Section */}

                <section className="about-cta">

                    <div className="about-cta-card">

                        <h2>Ready to taste the magic?</h2>

                        <p>
                            Explore our menu of handcrafted cakes and delightful
                            pastries. Freshly baked happiness is just a click away.
                        </p>

                        <button
                            className="cta-btn"
                            onClick={() => navigate("/pastries")}
                        >
                            Explore Menu & Order
                        </button>

                    </div>

                </section>
            


            <Footer />
        </>
    );
}

export default About;