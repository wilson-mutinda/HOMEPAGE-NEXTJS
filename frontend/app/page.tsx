'use client'
import { useState } from "react"

function Home () {

  const [showItems, setShowItems] = useState(false);

  const products = [
    { name: "Wireless Earbuds", price: "400", image: "/earbuds.png" },
    { name: "Smart Watch", price: "700", image: "/smartwatch.png" },
    { name: "4K Monitor", price: "8000", image: "/4k.png" },
  ]

  const features = [
    { title: "Secure Payment", desc: "All transactions are encrypted and secure with multiple paymnet options", image: "/lock.png" },
    { title: "Fast Delivery", desc: "We ship nationwide with delivery in 2-3 business days for most items.", image: "/cargo-truck.png" },
    { title: "24/7 Support", desc: "Our customer service team is available around the clock to assist you.", image: "/customer-support.png" },
  ]

  const contacts = [
    { title: "Address", desc: ["123 Tech Street"], image: "/address.png" },
    { title: "Phone", desc: ["+254 791 738 418"], image: "/phone.svg" },
    { title: "Email", desc: ["mutidawilz@gmail.com"], image: "/email.svg" },
    { title: "Working Hours", desc: ["Monday-Friday: 9am-8pm", "Saturday-Sunday: 10am-6pm"], image: "/hour.png" },
  ]

  return (

    <div className="bg-gray-100 min-h-screen">

      {/* navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">

          <div className="flex items-center justify-between">
            {/* logo */}
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="logo" width={60} />
              <span className="text-3xl font-bold text-blue-600">ElectroHub</span>
            </div>

            {/* desktop menu */}
            <div className="hidden md:flex items-center gap-4">
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#">Home</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#about">About Us</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#features">Features</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#contact">Contact Us</a>
              <a className="text-white bg-blue-600 px-4 py-2 rounded-md font-bold" href="#">Login</a>
            </div>

            {/* mobile menu */}
            <div className="md:hidden">
              <button onClick={() => setShowItems(!showItems)}>
                <img src="/dial-pad.png" alt="phone" width={40} />
              </button>
            </div>
          </div>

          {showItems && (
            <div className="flex flex-col items-center border-t space-y-2 md:hidden">
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#">Home</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#about">About Us</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#features">Features</a>
              <a className="text-gray-600 font-bold hover:text-blue-600" href="#contact">Contact Us</a>
              <a className="text-white bg-blue-600 px-4 py-2 rounded-md font-bold" href="#">Login</a>
            </div>
          )}
        </div>
      </nav>

      {/* hero section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-center text-white text-5xl font-bold mb-6">Welcome to ElectroHub</h3>
          <p className="text-center text-white mx-auto max-w-2xl text-xl mb-4">Your one-step destination for the latest electronics and gadgets at unbeatable prices.</p>

          <div className="flex items-center justify-center gap-4">
            <button className="bg-white rounded-md px-6 py-3 font-bold text-blue-600">Shop Now</button>
            <button className="border font-bold hover:text-blue-600 text-white rounded-md px-6 py-3 hover:bg-white">View Details</button>
          </div>
        </div>
      </section>

      {/* featured products section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          {/* title */}
          <h3 className="text-center text-3xl mb-12 font-bold">Featured Products</h3>

          {/* products */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div className="bg-gray-50 rounded-lg shadow-md hover:shadow-lg" key={index}>
                {/* image */}
                <div className="bg-gray-200 flex justify-center items-center h-72 rounded-lg">
                  <img src={product.image} alt={product.image} width={100} />
                </div>

                {/* desc */}
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-xl font-bold text-blue-600">{product.price}</p>

                  {/* cart button */}
                  <button className="w-full rounded-md bg-blue-600 mt-2 p-2 text-white font-bold">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* about us section */}
      <section id="about" className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          {/* title */}
          <h3 className="text-center text-3xl mb-12 font-bold">About Us</h3>
          <div className="flex items-center gap-8 flex-col md:flex-row">
            {/* image */}
            <div className="bg-gray-200 h-80 flex items-center justify-center md:w-1/2 w-full rounded-md">
              <img src="/logo.png" alt="logo" width={300} />
            </div>
            {/* info */}
            <div className="md:w-1/2">
              <h3 className="text-center font-bold text-xl mb-4">Why Choose ElectroHub?</h3>
              <p className="text-lg text-gray-600 mb-4">At ElectroHub, we&apos;re passionate about technology and committed to bringing you the latest alectronic devices 
                from trusted brands around the world. Since 2020, we&apos;ve been tech enthusiasts with high-quality products at competitive prices.
              </p>
              <div className="">
                <ul className="space-y-3">

                  <li className="flex gap-1">
                    <img src="/checked.png" alt="checked" width={20} />
                    <span>5+ years of industry experience</span>
                  </li>

                  <li className="flex gap-1">
                    <img src="/checked.png" alt="checked" width={20} />
                    <span>Authentic products with manufacturer warranty</span>
                  </li>

                  <li className="flex gap-1">
                    <img src="/checked.png" alt="checked" width={20} />
                    <span>Free shipping on orders over 15,000</span>
                  </li>

                  <li className="flex gap-1">
                    <img src="/checked.png" alt="checked" width={20} />
                    <span>30-day money-back guarantee</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* features section */}
      <section id="features" className="bg-white py-16">
        <div className="container mx-auto px-4">
          {/* title */}
          <h3 className="font-bold text-center text-3xl mb-12">Why Shop With Us?</h3>

          {/* features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div className="rounded-md bg-gray-100 p-6 shadow-md hover:shadow-lg" key={index}>
                {/* image */}
                <img src={feature.image} alt={feature.image} width={40} />
                <div className="">
                  <h3 className="text-center font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-center text-lg">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* contact us section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* title */}
          <h3 className="text-3xl font-bold text-center mb-12">Contact Us</h3>
          <div className="flex flex-col md:flex-row gap-8">
            {/* form */}
            <div className="md:w-1/2 bg-white rounded-md p-8 shadow-md hover:shadow-lg">
              <form action="">
                {/* title */}
                <h3 className="font-bold text-xl mb-4">Send us a message</h3>

                {/* name */}
                <div className="">
                  <label className="block text-gray-500 mb-4" htmlFor="name">Name</label>
                  <input className="rounded-md border w-full p-2 mb-4 hover:border-blue-600 outline-none" type="text" name="name" id="name" placeholder="Your name" />
                </div>

                {/* Email */}
                <div className="">
                  <label className="block text-gray-500 mb-4" htmlFor="email">Email</label>
                  <input className="rounded-md border w-full p-2 mb-4 hover:border-blue-600 outline-none" type="email" name="email" id="email" placeholder="Your email" />
                </div>

                {/* message */}
                <div className="">
                  <label className="block text-gray-500 mb-4" htmlFor="message">Message</label>
                  <textarea className="rounded-md border w-full p-2 mb-4 hover:border-blue-600 outline-none" name="message" id="message" placeholder="Your message" rows={4}></textarea>
                </div>

                {/* send message button */}
                <button className="bg-blue-600 text-white w-full rounded-md p-2 font-bold">
                  Send Message
                </button>
              </form>
            </div>
            {/* info */}
            <div className="bg-white rounded-md md:w-1/2 p-8 shadow-md hover:shadow-lg ">
              {/* title */}
              <h3 className="text-xl font-bold mb-4">Get in Touch</h3>

              {/* contacts */}
              <div className="">
                {contacts.map((contact, index) => (
                  <div className="flex items-center gap-2 space-y-2" key={index}>
                    {/* image */}
                    <img src={contact.image} alt={contact.image} width={40} />
                    <div className="">
                      <h3 className="font-bold mb-2">{contact.title}</h3>
                      <p className="text-gray-600">{contact.desc.map((line, index) => (
                        <span key={index}>
                          {line}
                          <br />
                        </span>
                      ))}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-gray-700 py-16">
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* electrohub */}
            <div className="">
              <h3 className="font-bold text-white mb-2">ElectroHub</h3>
              <p className="text-gray-300">Your tusted partner for all electronics since 2020.</p>
            </div>

            {/* Quick Links */}
            <div className="">
              <h3 className="font-bold text-white mb-2">Quick Links</h3>
              <ul className="space-y-3">
                <li className="flex flex-col">
                  <a className="text-gray-300 hover:text-white" href="#">Home</a>
                  <a className="text-gray-300 hover:text-white" href="#about">About Us</a>
                  <a className="text-gray-300 hover:text-white" href="#features">Features</a>
                  <a className="text-gray-300 hover:text-white" href="#contact">Contact Us</a>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div className="">
              <h3 className="font-bold text-white mb-2">Categories</h3>
              <ul className="space-y-3">
                <li className="flex flex-col">
                  <a className="text-gray-300 hover:text-white" href="#">Smartphones</a>
                  <a className="text-gray-300 hover:text-white" href="#">Laptops</a>
                  <a className="text-gray-300 hover:text-white" href="#">Audio devices</a>
                  <a className="text-gray-300 hover:text-white" href="#">Accessories</a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="">
              <h3 className="font-bold text-white mb-2">Newsletter</h3>
              <p className="text-gray-300 mb-4">Subscribe for updates and offers</p>

              <input className="rounded-l-md p-2 outline-none" type="email" name="email" id="email" placeholder="mutidawilz@gmail.com" />
              <button className="rounded-r-md bg-blue-600 p-2 text-white">Subscribe</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
