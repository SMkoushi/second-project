import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const Home = ()=>{
  return(
    <>
    <Navbar/>
    <div className="hero-section">
      <h2>Welcome to Cartify</h2>
      <button>Shop now</button>
    </div>
    <center><h1>Products</h1></center>

    <div className="products">
      <img src="https://www.tpupolymer.com/js/htmledit/kindeditor/attached/20220729/20220729181358_47088.jpg" alt="" />
      <img src="https://simplyfresh.info/wp-content/uploads/2015/09/simply-handlingdairy-300x207.jpg" alt="" />
      <img src="https://www.diagnosisdiet.com/assets/images/6/fruit-og-z8vk4201s653efw.jpg" alt="" />
    </div>

    <div className="products">
      <img src="https://www.tpupolymer.com/js/htmledit/kindeditor/attached/20220729/20220729181358_47088.jpg" alt="" />
      <img src="https://simplyfresh.info/wp-content/uploads/2015/09/simply-handlingdairy-300x207.jpg" alt="" />
      <img src="https://www.diagnosisdiet.com/assets/images/6/fruit-og-z8vk4201s653efw.jpg" alt="" />
    </div>
    <Footer/>
    </>
  )
}
export default Home