import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { FaHeart, FaInstagram, FaTiktok, FaFacebook, FaSnapchat, FaArrowUp, FaTag } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    'https://cdn.pixabay.com/photo/2020/12/05/10/31/woman-5805574_1280.jpg',
    'https://cdn.pixabay.com/photo/2015/05/31/14/46/cuffs-791991_1280.jpg',
    'https://cdn.pixabay.com/photo/2015/05/31/14/45/bracelet-791988_1280.jpg',
  ];
  const texts = [
    { title: 'Life and Trend ', buttonText: 'Explore Now' },
    { title: 'Health and Wellness', buttonText: 'Get Started' },
    { title: 'Sustainable Living', buttonText: 'Join Us' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  function FeaturedCollection() {
    const initialTime = 48 * 60 * 60;
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [isVisible, setIsVisible] = useState(true);

    

    useEffect(() => {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 0) {
            clearInterval(timer);
            setIsVisible(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }, []);

    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    if (!isVisible) return null;

    return (
      <div className="font-sans bg-gray-100">
        <main className="pt-28 space-y-20 px-4 sm:px-8 lg:px-16">

          {/* Hero Section */}
          <section className="relative overflow-hidden h-96 bg-gray-200 rounded-xl">
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
              style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
            >
              <div className="absolute bottom-20 left-10 text-white space-y-4 transition-opacity duration-1000 opacity-100">
                <h2 className="text-4xl md:text-5xl font-bold">{texts[currentImageIndex].title}</h2>
              <button
  onClick={() => navigate('/productlist')}
  className="px-6 md:px-8 py-3 bg-teal-600 hover:bg-teal-700 rounded-full text-lg md:text-xl transition"
>
  {texts[currentImageIndex].buttonText}
</button>

              </div>
            </div>
          </section>

          {/* Bestselling */}
          <section className="text-center">
            <h2 className="text-5xl font-semibold text-teal-700 mb-10">Our Bestselling</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
              {['Article 1', 'Article 2', 'Article 3'].map((name, index) => (
                <div key={index} className="relative bg-white shadow-xl rounded-lg p-6 transition-transform hover:scale-105 group min-h-[420px]">
                  <img src={`https://via.placeholder.com/300x300.png?text=Product+${index + 1}`} alt={name} className="w-full h-60 object-cover rounded-lg" />
                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    <span className="bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full">HOT</span>
                    <FaHeart className="text-gray-500 hover:text-red-600 cursor-pointer" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">{name}</h3>
                  <p className="text-gray-600 text-lg">$10.00</p>
                  <button
                    className="mt-4 w-full bg-teal-600 text-white py-3 rounded-full hidden group-hover:block opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => window.location.href = "/products"}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Photo & Text */}
          <section className="flex flex-wrap gap-8 justify-center">
            {/* Full image */}
            <div className="w-full md:w-1/2 h-96 bg-cover bg-center rounded-lg transform hover:scale-105 transition" style={{ backgroundImage: "url('https://cdn.pixabay.com/photo/2015/05/31/13/27/hands-791744_1280.jpg')" }} />
            {/* Columns */}
            {[
              {
                img: "https://cdn.pixabay.com/photo/2016/11/29/13/27/accessory-1869839_1280.jpg",
                text: "Accessories always enhance your wrist! Never leave them aside again."
              },
              {
                img: "https://cdn.pixabay.com/photo/2019/02/18/14/47/couple-4004620_640.jpg",
                text: "Some objects create invisible connections and strengthen the emotions you feel, drawing luck and serenity into your life. Did you know that?"
              },
              {
                img: "https://cdn.pixabay.com/photo/2017/07/15/18/32/gay-2507365_640.jpg",
                text: "Wear your colors and make your pride a powerful statement of who you are."
              }
            ].map(({ img, text }, i) => (
              <div key={i} className="flex flex-col w-full md:w-1/4 space-y-4">
                <div className="w-full h-56 bg-cover bg-center rounded-lg hover:scale-105 transition" style={{ backgroundImage: `url(${img})` }} />
                <p className="text-lg text-gray-800">{text}</p>
              </div>
            ))}
          </section>

          {/* Deals */}
          <section className="bg-gray-50 text-center py-16 rounded-lg">
            <h2 className="text-4xl font-bold text-teal-700">Deals Off the Day</h2>
            <p className="text-xl text-gray-600 mt-4">Up to 25% discount on your first purchase!</p>
            <h3 className="text-5xl font-bold text-red-600 mt-4 animate-pulse">Offer 25%</h3>
          </section>

          {/* Featured Collection */}
          <section className="text-center">
            <h2 className="text-5xl font-semibold text-teal-700 mb-12">Featured Collection</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {Array.from({ length: 8 }, (_, index) => (
                <div key={index} className="relative bg-white shadow-xl rounded-lg overflow-hidden group min-h-[420px]">
                  <img src={`https://via.placeholder.com/300x300.png?text=Product+${index + 1}`} alt="Product" className="w-full h-60 object-cover" />
                  {(index === 4 || index === 7) && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white p-2 rounded-full flex items-center text-sm">
                      <FaTag className="mr-2" />
                      Promo
                    </div>
                  )}
                  <h3 className="mt-4 text-xl font-semibold text-gray-800">Product Name {index + 1}</h3>
                  <p className="text-gray-600">$12.00</p>
                  {(index === 4 || index === 7) && (
                    <div className="absolute bottom-14 left-2 text-white bg-black bg-opacity-50 p-2 rounded-md text-sm">
                      Promo ends in:
                      <div className="font-bold text-lg">
                        {hours}:{minutes < 10 ? `0${minutes}` : minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                      </div>
                      <div className="h-2 w-full bg-gray-300 mt-2">
                                               <div
                          className="h-full bg-red-500 transition-all duration-1000 ease-in-out"
                          style={{ width: `${(timeLeft / initialTime) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {index < 4 ? (
                    <button
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-11/12 bg-teal-600 text-white py-3 rounded-full hidden group-hover:block opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"
                      onClick={() => window.location.href = "/view"}
                    >
                      View Article
                    </button>
                  ) : (
                    <button
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-11/12 bg-teal-600 text-white py-3 rounded-full hidden group-hover:block opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"
                      onClick={() => window.location.href = "/products"}
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-16 px-4 bg-gray-200">
            <h2 className="text-4xl font-bold text-teal-700 text-center mb-12">What Our Customers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                {
                  name: 'John Doe',
                  text: 'Quality is superb, definitely recommend!',
                  image: 'https://cdn.pixabay.com/photo/2024/06/22/23/00/boy-8847074_640.jpg'
                },
                {
                  name: 'Jane Smith',
                  text: 'Fantastic experience, love the product!',
                  image: 'https://cdn.pixabay.com/photo/2019/11/03/20/11/portrait-4599553_640.jpg'
                },
                {
                  name: 'Michaelle Johnson',
                  text: 'Absolutely love it, high quality and stylish!',
                  image: 'https://cdn.pixabay.com/photo/2016/11/29/06/08/woman-1867715_640.jpg'
                }
              ].map((testimonial, i) => (
                <div key={i} className="flex flex-col items-center space-y-4">
                  <div
                    className="w-32 h-32 bg-cover bg-center rounded-full border-4 border-teal-600"
                    style={{ backgroundImage: `url(${testimonial.image})` }}
                  />
                  <p className="text-lg text-gray-800">"{testimonial.text}"</p>
                  <p className="text-md font-semibold text-teal-600">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Social Media */}
          <section className="text-center py-16 px-4">
            <h2 className="text-4xl font-semibold text-teal-700 mb-10">Follow Us On</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: FaInstagram, image: 'https://cdn.pixabay.com/photo/2017/08/07/09/33/hands-2601942_1280.jpg', name: 'Instagram' },
                { icon: FaTiktok, image: 'https://cdn.pixabay.com/photo/2017/08/11/12/52/rakhi-2630652_1280.jpg', name: 'TikTok' },
                { icon: FaFacebook, image: 'https://cdn.pixabay.com/photo/2014/03/06/21/57/coffer-281251_640.jpg', name: 'Facebook' },
                { icon: FaSnapchat, image: 'https://cdn.pixabay.com/photo/2014/09/16/18/30/bracelets-448622_640.jpg', name: 'Snapchat' },
              ].map(({ icon: Icon, image, name }, index) => (
                <div
                  key={index}
                  className="relative w-full h-56 bg-cover bg-center hover:bg-gray-200 flex items-center justify-center group rounded-xl"
                  style={{ backgroundImage: `url(${image})` }}
                >
                  <Icon className="text-4xl text-white group-hover:text-gray-700 transition duration-300" />
                  <span className="absolute bottom-4 text-white font-semibold text-lg group-hover:text-gray-800">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter */}
          <section className="text-center py-16 bg-gray-50 px-4">
            <h2 className="text-4xl font-semibold text-teal-700">Get 20% Off</h2>
            <p className="text-xl text-gray-700 mb-6">
              Subscribe to our newsletter and get 20% off your first order.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <input
                type="email"
                placeholder="Your email"
                className="w-full sm:w-80 p-3 rounded-lg shadow-md text-lg border-2 border-gray-300 focus:border-teal-600"
              />
              <button className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white text-lg font-medium rounded-lg shadow-md transition duration-300">
                Subscribe
              </button>
            </div>
          </section>

        </main>

        {/* Scroll to Top */}
        <div className="fixed bottom-8 right-8 z-50">
          <button
            className="bg-teal-600 text-white p-3 rounded-full shadow-lg hover:bg-teal-700 transition-transform transform hover:scale-110"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <FaArrowUp className="text-xl" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <FeaturedCollection />
    </div>
  );
};

export default Home;

