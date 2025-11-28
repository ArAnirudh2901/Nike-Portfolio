import Image from "next/image";

export default function Home() {
  return (
    <>
      <nav className="nav">
        <ul className="nav-menu">
          <li><a href="#" className="nav-link">Home</a></li>
          <li><a href="#" className="nav-link">Collection</a></li>
          <li><a href="#" className="nav-link">About</a></li>
          <li><a href="#" className="nav-link">Contact</a></li>
        </ul>
      </nav>

      <aside className="sidebar">
        <Image
          src="/nike-logo.svg"
          alt="Nike"
          width={50}
          height={18}
          className="sidebar-logo"
        />
        <div className="sidebar-text">
          STYLE TAKES OVER
        </div>
      </aside>

      <main className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Air Max
          </h1>
          <h2 className="hero-subtitle">
            Nike Air Max 90
          </h2>
          <p className="hero-price">
            $130
          </p>
          <p className="hero-description">
            Nothing as fly, nothing as comfortable, nothing as proven. The Nike Air Max 
            90 stays true to its OG running roots with the iconic Waffle sole, stitched 
            overlays and classic TPU details. Classic colors celebrate your fresh look 
            while Max Air cushioning adds comfort to the journey.
          </p>
          <button className="btn">
            Add to Cart
          </button>
        </div>

        <div className="product-image-wrapper">
          <div className="product-image-container">
            <div className="product-image-bg"></div>
            
            <Image
              src="/circles.png"
              alt=""
              width={280}
              height={280}
              className="circle-decoration circle-1"
            />
            <Image
              src="/circles.png"
              alt=""
              width={200}
              height={200}
              className="circle-decoration circle-2"
            />
            <Image
              src="/circles.png"
              alt=""
              width={180}
              height={180}
              className="circle-decoration circle-3"
            />
            
            <Image
              src="/nike-shoe.png"
              alt="Nike Air Max 90"
              width={700}
              height={700}
              className="product-image"
              priority
            />
          </div>
        </div>
      </main>
    </>
  );
}
