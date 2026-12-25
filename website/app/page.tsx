
"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle Side Menu
  const toggleSideMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsSideMenuOpen((prev) => !prev);
  };

  // Close Side Menu
  const closeSideMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsSideMenuOpen(false);
  };

  // Toggle Mobile Menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  // Close Mobile Menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Body Class
  useEffect(() => {
    document.body.classList.toggle("on-side", isSideMenuOpen);

    return () => {
      document.body.classList.remove("on-side");
    };
  }, [isSideMenuOpen]);

  return (
    <>
      {/* Header */}
      <header id="Header">
        <nav
          className={`navbar mobile-sidenav navbar-box navbar-default validnavs navbar-sticky no-background navbar-fixed ${
            isSideMenuOpen ? "pause-sticked" : ""
          }`}
        >
          <div className="container nav-box d-flex justify-content-between align-items-center">

            {/* Navbar Header */}
            <div className="navbar-header">
              <button
                type="button"
                className="navbar-toggle"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <i className="bi bi-list"></i>
              </button>

              <a className="navbar-brand" href="/">
                <img
                  src="/assets/img/logo-light.png"
                  className="logo logo-display"
                  alt="Logo"
                />
                <img
                  src="/assets/img/logo.png"
                  className="logo logo-scrolled"
                  alt="Logo"
                />
              </a>
            </div>

            {/* Navigation Menu */}
            <div
              className={`collapse navbar-collapse ${
                isMobileMenuOpen ? "show" : ""
              }`}
              id="navbar-menu"
            >
              <img src="/assets/img/logo.png" alt="Logo" />

              <button
                type="button"
                className="navbar-toggle"
                onClick={toggleMobileMenu}
                aria-label="Close menu"
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <ul
                className="nav navbar-nav navbar-center"
                data-in="fadeInDown"
                data-out="fadeOutUp"
              >
                <li>
                  <a href="#Feature" onClick={closeMobileMenu}>
                    Features
                  </a>
                </li>
                <li>
                  <a href="#Solution" onClick={closeMobileMenu}>
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#About" onClick={closeMobileMenu}>
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#Pricing" onClick={closeMobileMenu}>
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#Contact" onClick={closeMobileMenu}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Right Navigation */}
            <div className="attr-right">
              <div className="attr-nav attr-box">
                <ul>
                  {/* Side Menu Toggle */}
                  <li className="side-menu">
                    <a
                      href="#"
                      onClick={toggleSideMenu}
                      aria-label="Open side menu"
                      aria-expanded={isSideMenuOpen}
                    >
                      <span className="bar-1"></span>
                      <span className="bar-2"></span>
                      <span className="bar-3"></span>
                    </a>
                  </li>

                  {/* Buttons */}
                  <li className="button d-flex gap-2">
                    <a className="btn btn-style-one light" href="#">
                      Login
                    </a>
                    <a className="btn btn-style-one" href="#Pricing">
                      Start Free
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Side Menu */}
            <div className={`side ${isSideMenuOpen ? "on" : ""}`}>

              {/* Close Button */}
              <a
                href="#"
                className="close-side"
                onClick={closeSideMenu}
                aria-label="Close side menu"
              >
                <i className="bi bi-x"></i>
              </a>

              {/* Logo & Description */}
              <div className="widget">
                <div className="logo">
                  <img
                    src="/assets/img/logo-light.png"
                    alt="Logo"
                  />
                </div>

                <h4>How eBillNext Works</h4>  
                <p>1. Create Account 2. Create Bill 3. Manage Shop</p>
                <p>Free plan | 1-Month Free Trial</p>
              </div>
              <h3>Software Features</h3>
              {/* Address */}
              <div className="widget address">
                <div>
                  <ul>
                    <li>
                      <div className="content">
                        <p>Smart Billing</p>
                        <strong>Create bills quickly and easily.</strong>
                      </div>
                    </li>
                     <li>
                      <div className="content">
                        <p>Product Management</p>
                        <strong>Manage products, prices and categories.</strong>
                      </div>
                    </li>
                     <li>
                      <div className="content">
                        <p>Barcode Management</p>
                        <strong>Generate, print and scan barcodes.</strong>
                      </div>
                    </li>
                    <li>
                      <div className="content">
                        <p>Stock Management</p>
                        <strong>Track stock and product quantities.</strong>
                      </div>
                    </li>
                     <li>
                      <div className="content">
                        <p>Customer Management</p>
                        <strong>Save customer details and purchase history.</strong>
                      </div>
                    </li>
                     <li>
                      <div className="content">
                        <p>Business Management</p>
                        <strong>Save customer details and purchase history.</strong>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Newsletter */}
              <div className="widget newsletter">
                <a href="#Pricing" className="btn apple-btn"><i className="bi bi-whatsapp"></i> Start Free</a>
                <a className="btn apple-btn-otline"><i className="bi bi-whatsapp"></i> Ask on WhatsApp</a>
              </div>

              {/* Social Links */}
              <div className="widget social">
                <ul className="link">
                  <li>
                    <a href="#">
                      <i className="bi bi-facebook"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="bi bi-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="bi bi-youtube"></i>
                    </a>
                  </li>
                </ul>
              </div>

            </div>

          </div>

          {/* Overlay Screen */}
          <div
            className={`overlay-screen ${
              isSideMenuOpen ? "on" : ""
            }`}
            onClick={() => setIsSideMenuOpen(false)}
          ></div>

        </nav>
      </header>

    <div id="Hero" className="banner-style-one bg-dark text-light bg-dark bg-cover" style={{ backgroundImage: "url('/assets/img/shape/1.jpg')" }}>
        <div className="shape">
            <img src="/assets/img/illustration/1.png" alt="Image Not Found" />
        </div>
        <div className="container">
            <div className="row align-items-center">
                <div className="col-xl-7 col-lg-6 pr-50 pr-md-15 pr-xs-15">
                    <div className="banner-style-one-content">
                        <span className="sub-title">Start Free. Upgrade When Your Business Grows.</span>
                        <h1 className="hero-title">Simple Billing <span className="line-break">& Inventory Software</span><span className="other">for Every Small Business</span></h1>
                        <p>Create bills, manage products, track inventory and monitor sales with one easy-to-use business management solution.</p>
                        <div className="btn-flex mt-30">
                            <a href="#Feature" className="btn btn-style-one light">Explore Features </a>
                            <a href="#Pricing" className="btn btn-style-one">Start Free - &#8377;0 Forever <i className="bi bi-arrow-right"></i></a>
                        </div>
                        <ul>
                            <li>- No Credit Card Required</li>
                            <li>- No Autopay</li>
                        </ul>
                    </div>
                </div>
                <div className="col-xl-5 col-lg-6">
                    <div className="banner-one-dashbaord">
                        <img src="/assets/img/dashboard/1.jpg" alt="Image Not Found" />
                        <div className="card-style-one bg-theme text-light">
                            <p>Invoices Generated</p>
                            <div className="js-counter">₹3,42,800</div>
                            <img src="/assets/img/illustration/2.png" alt="Image Not Found" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <section id="Trusted" className="highlights-section">
        <div className="container">
            <div className="trusted-row">
                <div className="trusted-col">
                    <h4>Easy Billing</h4>
                    <p>Generate bills quickly.</p>
                </div>
                <div className="trusted-col">
                    <h4>Stock Management</h4>
                    <p>Manage products and stock.</p>
                </div>
                 <div className="trusted-col">
                    <h4>Customer Records</h4>
                    <p>Manage customer details easily.</p>
                </div>
                <div className="trusted-col">
                    <h4>Sales Reports</h4>
                    <p>Understand your business.</p>
                </div>
            </div>
        </div>
    </section>

    <div id="About" className="feature-style-one-area default-padding">
        <div className="container">
            <div className="feature-style-one-items">
                <div className="row">
                    <div className="col-lg-10 mx-auto">
                        <div className="top-info text-center">
                            <div className="title split-text">Everything You Need to Manage Your Shop</div>
                        </div>
                    </div>
                </div>
                <div className="feature-one-contents">
                    <div className="row">
                        <div className="col-xl-6">
                            <div className="card-items">
                                <div className="user-card-item bg-dark text-light fade-amin-item" style={{ backgroundImage: "url('/assets/img/shape/6.jpg')" }}>
                                    <div className="progressbar">
                                        <div className="circle" data-percent="67">
                                            <strong></strong>
                                        </div>
                                        <span>Active User</span>
                                    </div>
                                    <div className="info">
                                        <div className="user-card">
                                            <div className="thumb">
                                                <img src="/assets/img/team/1.jpg" alt="Image Not Found" />
                                                <img src="/assets/img/team/2.jpg" alt="Image Not Found" />
                                                <img src="/assets/img/team/3.jpg" alt="Image Not Found" />
                                                <i className="fas fa-plus"></i>
                                            </div>
                                            <div className="content">
                                                <h3>46,800</h3>
                                                <p>Service owners trust us </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="account-card mt-30 fade-amin-item" data-delay="0.2">
                                    <div className="right">
                                        <h4>How eBillNext Works</h4>
                                        <ul>
                                            <li>
                                                <h5>01. Sign Up</h5>
                                                <p>Create your account.</p>
                                            </li>
                                            <li>
                                                <h5>02. Create Your Bill</h5>
                                                <p>Choose your billing mode.</p>
                                            </li>
                                            <li><h5>03. Manage Your Shop</h5>
                                                <p>Track your business.</p>
                                            </li>
                                        </ul>
                                        <a href="contact-us.html" className="btn btn-style-one">Start Free - &#8377;0 Forever <i className="bi bi-arrow-right"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 mt-md-30 mt-xs-30">
                            <div className="feature-carousel bg-dark text-light swiper fade-amin-item" data-delay="0.2">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="feature-caruosel-item">
                                            <div className="icon">
                                                <img src="/assets/img/icon/message.png" alt="Image Not Found" />
                                            </div>
                                            <h4>eBillNext is a simple and affordable billing and business management software designed for small shops and growing businesses.</h4>
                                            <p>From quick billing to product management and specialized optical billing, our platform helps businesses manage their daily operations in one place.</p>
                                            <p>Our goal is to make business management easier, faster and more affordable for everyone.</p>
                                            <ul className="list-style-one">
                                                <li>Simple and easy-to-use software.</li>
                                                <li>Affordable plans for every business.</li>
                                                <li>Flexible solutions that grow with your business.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="Feature" className="tools-area overflow-hidden default-padding bg-gray-gradient">
        <div className="container">
            <div className="row">
                <div className="col-xl-4 col-lg-3">
                    <ul className="integration-tools-list">
                        <li className="fade-amin-item" data-fade-from="left">
                            <div className="icon">
                                <i className="bi bi-receipt"></i>
                                <h4>Smart Billing</h4>
                                <p>Create bills quickly and easily.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="left" data-delay="0.2">
                            <div className="icon">
                                <i className="bi bi-box-seam"></i>
                                <h4>Product Management</h4>
                                <p>Manage products, prices and categories.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="left" data-delay="0.4">
                            <div className="icon">
                                <i className="bi bi-upc-scan"></i>
                                <h4>Barcode Management</h4>
                                <p>Generate, print and scan barcodes.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="col-xl-4 col-lg-6 text-center">
                    <div className="tools-heading">
                        <img src="/assets/img/shape/direction-left.png" alt="Image Not Found" />
                        <div className="content">
                            <span className="sub-title fade-amin-item">Software Features</span>
                            <h2 className="split-text">Everything You Need to Manage Your Shop</h2>
                            <div className="fade-amin-item" data-delay="0.4">
                                <a href="#Pricing" className="btn btn-style-one mt-25">Start Free - &#8377;0 Forever <i className="bi bi-arrow-right"></i></a>
                            </div>
                        </div>
                        <img src="/assets/img/shape/direction-right.png" alt="Image Not Found" />
                    </div>
                </div>
                <div className="col-xl-4 col-lg-3 text-end">
                    <ul className="integration-tools-list">
                        <li className="fade-amin-item" data-fade-from="right">
                            <div className="icon">
                                <i className="bi bi-boxes"></i>
                                <h4>Stock Management</h4>
                                <p>Track stock and product quantities.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="right" data-delay="0.2">
                            <div className="icon">
                                <i className="bi bi-people"></i>
                                <h4>Customer Management</h4>
                                <p>Save customer details and purchase history.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="right" data-delay="0.4">
                            <div className="icon">
                                <i className="bi bi-bar-chart-line"></i>
                                <h4>Business Reports</h4>
                                <p>Save customer details and purchase history.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <div id="Solution" className="process-style-one-area default-padding-bottom bg-gray">
        <div className="container">
            <div className="process-one-wrap">
                <div className="row">
                    <div className="col-xl-4">
                        <div className="process-heading">
                            <div className="title split-text"> Billing Solutions for Every Shop</div>
                            <div className="fade-amin-item"><p>Whether you need simple billing, product billing or optical billing, eBillNext makes your work easier.</p></div>
                            <a href="#Contact" className="btn btn-style-one mt-25">Start Free - &#8377;0 Forever <i className="bi bi-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="col-xl-7 offset-xl-1">
                        <div className="process-style-one-items">

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span className="number">1</span>
                                    <div className="info">
                                        <h6>Free Plan <span className="badge text-bg-primary">forever</span> </h6>
                                        <h3>Quick Billing</h3>
                                        <p>Create bills instantly without maintaining a product database.</p>
                                    </div>
                                </div>

                                <ul className="list-style-one mb-4">
                                    <li>Manual item name and price</li>
                                    <li>Quantity and discount</li>
                                    <li>Automatic bill calculation</li>
                                    <li>Print and download invoices</li>
                                    <li>Previous bill history</li>
                                </ul>
                                <div className="thumb">
                                    <img src="/assets/img/illustration/5.jpg" alt="Image Not Found" />
                                </div>
                            </div>

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span className="number">2</span>
                                    <div className="info">
                                        <h6>Pro Plan</h6>
                                        <h3>Product & Inventory Billing</h3>
                                        <p>Manage products, prices, inventory and sales from one place.</p>
                                    </div>
                                </div>

                                <ul className="list-style-one mb-4">
                                    <li>Product ID and barcode</li>
                                    <li>Product categories</li>
                                    <li>Stock management</li>
                                    <li>Automatic stock deduction</li>
                                    <li>Customer and sales records</li>
                                </ul>
                                <div className="thumb">
                                    <img src="/assets/img/illustration/5.jpg" alt="Image Not Found" />
                                </div>
                            </div>

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span className="number">3</span>
                                    <div className="info">
                                        <h6>Industry plan</h6>
                                        <h3>Optical Billing</h3>
                                        <p>Specialized billing and order management for optical shops.</p>
                                    </div>
                                </div>

                                <ul className="list-style-one mb-4">
                                    <li>Frame and sunglasses management</li>
                                    <li>Lens selection</li>
                                    <li>Customer eye power records</li>
                                    <li>Frame and lens orders</li>
                                    <li>Advance and pending payments</li>
                                    <li>Optical sales reports</li>
                                </ul>
                                <div className="thumb">
                                    <img src="/assets/img/illustration/5.jpg" alt="Image Not Found" />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="Edition" className="services-style-one-area default-padding">
        <div className="container">
            <div className="row">
                <div className="col-lg-10 mx-auto text-center">
                    <div className="site-heading">
                        <span className="sub-title fade-amin-item">SaaS Cloud Edition vs Client-Server Edition</span>
                        <div className="title split-text">Choose the Right Plan for Your Shop</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="row gutter-md">
                <div className="col-lg-6">
                    <div className="card-style-three c-left fade-amin-item" style={{ backgroundImage: "url('/assets/img/shape/3.jpg')" }}>
                        <div className="info">
                            <h6>Subscription</h6>
                            <h3>SaaS Cloud Edition</h3>
                            <p>Access your billing software online without managing your own server.</p>
                            <ul className="list-style-one mb-5">
                                <li>Online registration and login</li>
                                <li>One shop per account</li>
                                <li>Single branch</li>
                                <li>Plan-based features</li>
                                <li>Subscription upgrades</li>
                                <li>Online data management</li>
                            </ul>
                            <h4>Starting at ₹0 </h4>
                            <a href="#Pricing" className="btn btn-primary">Explore Cloud Plans</a>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="card-style-three c-right fade-amin-item">
                        <div className="info">
                            <h6>One-Time Payment</h6>
                            <h3>Client-Server Edition</h3>
                            <p>A customized installation for businesses that need centralized management across multiple branches.</p>
                            <ul className="list-style-one mb-5">
                                <li>Own database and installation</li>
                                <li>Multiple branches</li>
                                <li>Business Super Admin</li>
                                <li>Shop Admin and users</li>
                                <li>Branch-wise products and customers</li>
                                <li>Combined business reports</li>
                            </ul>
                            <h4>Starting at ₹9,999</h4>
                            <a href="#Pricing" className="btn btn-primary">Request Custom Quotation</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="Use" className="brand-area default-padding-top overflow-hidden bg-gray" style={{ backgroundImage: "url('/assets/img/shape/1.png')" }}>
        <div className="container">
            <div className="site-heading text-center">
                <div className="row">
                    <div className="col-lg-8 mx-auto">
                        <div className="title split-text">One Software for Different Types of Shops</div>
                        <p>Manage your shop billing with simple and easy-to-use software.</p>
                        <ul className="fun-fact-style-two mt-50">
                            <li>
                                <div className="js-counter">1.1K</div>
                                <h4>Active Clients</h4>
                                <p>We have over 1280 active clients, <br /> who are our pride.</p>
                            </li>
                            <li>
                                <div className="js-counter">4.7</div>
                                <h4>Client Reviews</h4>
                                <p>Our rating is 4.9, we are committed <br /> to raising it  further.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className="container-fill">
            <div className="row">
                <div className="col-lg-12">
                    <div className="moving-scrolls">
                        <div className="moving-scroll-wrap d-flex align-items-center">
                            <div className="brand-style-one-item">
                                Retail Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Optical Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Stationery Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Mobile Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Garment Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Grocery Store <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Footwear Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Cosmetic Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Hardware Store <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Electronics Shop <span>Billing Software</span>
                            </div>
                        </div>
                    </div>
                    <div className="moving-scrolls">
                        <div className="moving-scroll-wrap d-flex align-items-center">
                            <div className="brand-style-one-item">
                                Gift Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Toy Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Book Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Watch Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Furniture Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Sports Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Pet Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Electrical Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Sweet Shop <span>Billing Software</span>
                            </div>
                            <div className="brand-style-one-item">
                                Bakery Shop <span>Billing Software</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="text-center mt-5">Optical as a specialized industry solution. Other industries can use Quick Bill or Product Bill.</div>
    </div>

    <div id="Pricing" className="pricing-style-one-area default-padding bottom-less bg-gray">
        <div className="container">
            <div className="row">
                <div className="col-lg-10 mx-auto">
                    <div className="site-heading text-center">
                        <span className="sub-title fade-amin-item">Start with a free plan. Choose a paid plan when you need more features.</span>
                        <div className="title split-text">Simple Pricing for Every Business</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="pricing-style-one-items fade-amin-item" data-delay="0.3">

                <div className="row">
                    <div className="col-lg-12 text-center">

                        <div className="nav nav-tabs pricing-tab-navs" id="nav-tab" role="tablist">
                            <button className="nav-link active" id="nav-id-1" data-bs-toggle="tab" data-bs-target="#tab1" type="button" role="tab" aria-controls="tab1" aria-selected="true">
                                <span>Monthly</span>
                            </button>
                            <button className="nav-link" id="nav-id-2" data-bs-toggle="tab" data-bs-target="#tab2" type="button" role="tab" aria-controls="tab2" aria-selected="false">
                                <span>One-time</span>
                            </button>
                        </div>

                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="tab-content pricing-tab-content text" id="nav-tabContent">


                            <div className="tab-pane fade show active" id="tab1" role="tabpanel" aria-labelledby="nav-id-1">
                                <div className="row">

                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Free</h3>
                                            <p className="p-desc">Perfect for shops that need simple billing.</p>
                                            <div className="pricing">₹0 <span>forever </span></div>
                                            <div className="punchline">No card. Nothing to cancel.</div>
                                            <ul className="list-style-three">
                                                <li>No subscription fee</li>
                                                <li>Quick billing</li>
                                                <li>Manual item entry </li>
                                                <li>Quantity and discount</li>
                                                <li>Print and download bills</li>
                                                <li>Previous bill history</li>
                                            </ul>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="#">Get Started Free <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>

                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one active" style={{ backgroundImage: "url('/assets/img/shape/7-light.jpg')" }}>
                                            <h3>Smart</h3>
                                            <p className="p-desc">For shops that manage products and stock.</p>
                                            <div className="pricing">₹9.00 <span>month </span></div>
                                            <div className="punchline">No autopay. 1-month free trial</div>
                                            <ul className="list-style-three">
                                                <li>Everything in Starter </li>
                                                <li>Product management</li>
                                                <li>Product ID and categories</li>
                                                <li>Inventory management</li>
                                                <li>Customer records </li>
                                                <li>Sales reports</li>
                                            </ul>
                                            <a className="btn btn-style-one mt-30" href="">Start with Smart <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Industry </h3>
                                            <p className="p-desc">Specially designed for optical shops.</p>
                                            <div className="pricing">₹99.00 <span>month </span></div>
                                            <div className="punchline">No autopay. 1-month free trial</div>
                                            <ul className="list-style-three">
                                                <li>Everything in Professional </li>
                                                <li>Frame and sunglasses </li>
                                                <li>Generate and print barcodes </li>
                                                <li>Manage lens orders </li>
                                                <li>Save customer eye power</li>
                                                <li>Advance and pending payments</li>
                                            </ul>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="">Start with Industry <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="tab-pane fade" id="tab2" role="tabpane2" aria-labelledby="nav-id-2">
                                <div className="row">
                                   <div className="col-xl-4 col-lg-4 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Business</h3>
                                            <p>For businesses needing custom software.</p>
                                            <div className="pricing">₹9,999 <span>start </span></div>
                                            <div className="punchline">For single-shop businesses</div>
                                            <ul className="list-style-three">
                                                <li>One business owner </li>
                                                <li>One shop / branch </li>
                                                <li>Multiple users</li>
                                                <li>Product & inventory management </li>
                                                <li>Barcode generation & scanning</li>
                                                <li>Customer management</li>
                                                <li>Sales reports</li>
                                                <li>Own server and database</li>
                                                <li>Lifetime licence</li>
                                            </ul>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="#Contact">Request Custom Software <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                    <div className="col-xl-4 col-lg-4 col-md-6 mb-30">
                                        <div className="pricing-style-one active" style={{ backgroundImage: "url('/assets/img/shape/7-light.jpg')" }}>
                                            <h3>Business Pro</h3>
                                            <p>For businesses needing custom software.</p>
                                            <div className="pricing">₹29,999 <span>start </span></div>
                                            <div className="punchline">For multi-branch businesses</div>
                                            <ul className="list-style-three">
                                                <li>Everything in Business </li>
                                                <li>Maximum 5 branches </li>
                                                <li>Multiple branch administrators</li>
                                                <li>Branch-wise products & customers</li>
                                                <li>Branch-wise sales reports</li>
                                                <li>Combined business reports</li>
                                                <li>Centralized invoice management</li>
                                                <li>Super Admin dashboard</li>
                                                <li>Branch-wise user permissions</li>
                                            </ul>
                                            <a className="btn btn-style-one mt-30" href="#Contact">Request Custom Software <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                     <div className="col-xl-4 col-lg-4 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Business Plus</h3>
                                            <p>For businesses needing custom software.</p>
                                            <div className="pricing">Custom <span>price </span></div>
                                            <div className="punchline">For Enterprise businesses</div>
                                            <ul className="list-style-three">
                                                <li>Everything in Business Pro </li>
                                                <li>Unlimited or customized branch </li>
                                                <li>Custom billing modules </li>
                                                <li>Industry-specific solutions </li>
                                                <li>Custom products and workflows</li>
                                                <li>Advanced reports & dashboards</li>
                                                <li>Custom user roles & permissions</li>
                                                <li>Third-party API integrations</li>
                                                <li>Custom database & server setup</li>
                                            </ul>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="#Contact">Request Custom Software <i className="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                        <div className="row">
                            <div className="col-lg-12 text-center mt-4">
                                All paid subscriptions are manually renewable. No automatic payments.
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    </div>

    <section id="Comparison" className="plan-feature-section">
        <div className="container">
            <div className="row">
                <div className="col-lg-10 mx-auto">
                    <div className="site-heading text-center">
                        <span className="sub-title fade-amin-item">Start Free. Upgrade When Your Business Grows.</span>
                        <div className="title split-text">Plan Comparison</div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    <div className="apple-table-responsive">
                        <table className="table apple-table">
                            <thead className="table-light">
                                <tr>
                                    <th className="text-start">Features</th>
                                    <th>Starter</th>
                                    <th>Professional</th>
                                    <th>Industry</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="text-start">Quick Bill</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Product Bill</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Product Management</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Customer Records</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Sales Reports</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Barcode</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Optical Bill</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                                <tr>
                                    <td className="text-start">Optical Orders</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-muted">–</td>
                                    <td className="text-success fw-bold">✓</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <div id="Faq" className="faq-style-one-area default-padding-bottom">
        <div className="container">
            <div className="row">
                <div className="col-xl-4 col-lg-5">
                    <span className="sub-title fade-amin-item">Frequently Asked Question</span>
                    <h2>Got Questions? <br /> <span className="text-primary">We've Got Answers.</span></h2>
                    <p>Find answers to common questions about billing, subscriptions, payments and managing your shop with eBillNext.</p>
                    <ul className="list-style-three">
                        <li>Easy to get started</li>
                        <li>Flexible pricing plans</li>
                        <li>Simple billing solutions</li>
                    </ul>
                    <div className="mt-30">
                        <div className="funfact-card bg-dark text-light fade-amin-item">
                            <span className="bi bi-headset"></span>
                            <p>Our team is here to help you choose the right billing solution for your business.</p>
                            <a href="#Contact" className="btn btn-primary">Contact Our Team</a>
                            <i className="bi bi-arrow-right-long"></i>
                        </div>
                    </div>
                </div>
                <div className="col-xl-7 offset-xl-1 col-lg-7 mt-md-50 mt-xs-30">
                    <div className="accordion accordion-style-one-items fade-amin-item" data-delay="0.4" id="faqAccordion">
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="headingOne">
                                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                    Is the Starter plan really free?
                                </button>
                            </h2>
                            <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes! Starter is free forever. There is no subscription fee.</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="headingTwo">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                    Do I need a credit card to get started?
                                </button>
                            </h2>
                            <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>No. You can start using the Starter plan without entering card details.</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="headingThree">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                    Can I upgrade my plan later?
                                </button>
                            </h2>
                            <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes. You can upgrade to Professional or Industry whenever your business needs more features.</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="headingFour">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                    How can I pay for a subscription?
                                </button>
                            </h2>
                            <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>You can pay using UPI, debit cards, credit cards or net banking</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading5">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                                    Is optical shop billing available?
                                </button>
                            </h2>
                            <div id="collapse5" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes! Our Industry plan currently includes specialized optical shop billing. More industry solutions are coming soon.</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading6">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse6" aria-expanded="false" aria-controls="collapse6">
                                    Can I generate and print invoices?
                                </button>
                            </h2>
                            <div id="collapse6" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading7">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse7" aria-expanded="false" aria-controls="collapse7">
                                    Can I use eBillNext on mobile?
                                </button>
                            </h2>
                            <div id="collapse7" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading8">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse8" aria-expanded="false" aria-controls="collapse8">
                                    Can I manage multiple branches?
                                </button>
                            </h2>
                            <div id="collapse8" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>On Business plan</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading9">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse9" aria-expanded="false" aria-controls="collapse9">
                                    What is the difference between Cloud and Client-Server?
                                </button>
                            </h2>
                            <div id="collapse9" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>text...</p>
                                </div>
                            </div>
                        </article>
                        <article className="accordion-style-one-item">
                            <h2 className="accordion-header" id="heading10">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse10" aria-expanded="false" aria-controls="collapse10">
                                    Can you develop customized billing software?
                                </button>
                            </h2>
                            <div id="collapse10" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                <div className="accordion-body">
                                    <p>Yes! Choose Business Plan and share your business requirements. We will provide a custom quotation</p>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="Action" className="request-demo-area default-padding-bottom">
        <div className="container">
            <div className="req-demo-wrap text-center text-light bg-theme" style={{ backgroundImage: "url('/assets/img/shape/1.jpg')" }}>
                <div className="row">
                    <div className="col-xl-8 col-lg-10 mx-auto">
                        <p className="opacity-75">START YOUR BUSINESS JOURNEY</p>
                        <div className="title split-text">Ready to Make Billing Easier?</div>
                        <div className="fade-amin-item">
                            <ul className="list-style-four mt-30 mb-4">
                                <li>Start with our free plan. </li>
                                <li>No credit card.</li>
                                <li>No subscription and no expiry.</li>
                            </ul>
                            <a href="#Contact" className="btn btn-style-one light mt-30">Start Free - &#8377;0 Forever <i className="bi bi-arrow-right"></i></a>
                            <p className="mt-4 opacity-50">Upgrade whenever your business grows.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="Contact" className="contact-area overflow-hidden default-padding-bottom pt-md-110 pt-xs-70" style={{ backgroundImage: "url('/assets/img/shape/9.jpg')" }}>
        <div className="container">
            <div className="contact-form-heading mb-80 mb-md-50 mb-xs-40">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="title split-text">Let's Talk About Your Business</div>
                        <p>Have questions or need custom billing software? Tell us about your business. We are happy to help. </p>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="row justify-content-between">
                <div className="col-lg-4 pr-80 pr-md-15 pr-xs-15">
                    <div className="contact-style-two-info fade-amin-item" data-delay="0.5">
                        <ul>
                            <li>
                                <div className="icon">
                                    <i className="bi bi-envelope-open"></i>
                                </div>
                                <div className="info">
                                    <h2>Email address</h2>
                                    <a href="mailto:support@axten.com">contact@ebillnext.com</a>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <i className="bi bi-whatsapp"></i>
                                </div>
                                <div className="content">
                                    <h2>Whatsapp/Phone</h2>
                                    <a href="#">1234567890</a>
                                </div>
                            </li>
                            <li>
                                <div className="icon">
                                    <i className="bi bi-geo-alt-fill"></i>
                                </div>
                                <div className="info">
                                    <h2>Business Location</h2>
                                    <p>101, DLF Cyber City, Bhubaneswar</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="col-lg-7">
                    <form action="#" className="contact-form-style-two fade-amin-item" data-delay="0.7">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="form-group">
                                    <input className="form-control" id="name" name="name" placeholder="Full Name" type="text" />
                                    <span className="alert-error"></span>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="form-group">
                                    <input className="form-control" id="email" name="email" placeholder="Email Address*" type="email" />
                                    <span className="alert-error"></span>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="form-group">
                                    <input className="form-control" id="phone" name="phone" placeholder="Phone Number" type="text" />
                                    <span className="alert-error"></span>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="form-group">
                                    <div className="form-group">
                                              <select className="form-select" aria-label="Default select example" defaultValue="4">
                                                   <option value="" disabled>Select a Plan</option>
                                                    <option value="free">Free - ₹0 Forever</option>
                                                    <option value="smart">Smart - ₹9 / Month</option>
                                                    <option value="industry">Industry - ₹99 / Month</option>
                                                    <option value="business">Business - ₹9,999 Lifetime</option>
                                                    <option value="business-pro">Business Pro - ₹29,999 Lifetime</option>
                                                    <option value="business-plus">Business Plus - Custom Pricing</option>
                                                    <option value="custom">Custom Requirements</option>
                                                    <option value="contact">Contact</option>
                                                    <option value="other">Other</option>
                                              </select>
                                          </div>
                                    <span className="alert-error"></span>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="form-group comments">
                                    <textarea className="form-control" id="comments" name="comments" placeholder="Tell Us About Your Requirements"></textarea>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-12">
                                <button className="btn btn-style-one" type="submit" name="submit" id="submit">
                                    Submit Enquiry
                                </button>
                            </div>
                        </div>

                        <div className="col-lg-12 alert-notification">
                            <div id="message" className="alert-msg"></div>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    </div>

    <footer id="Footer" className="footer-style-one text-light overflow-hidden">
        <div className="container">
            <div className="f-items">
                <div className="row">
                    <div className="col-lg-4 col-md-12 footer-item mt-50">
                        <div className="f-item about">
                            <div className="content">
                                <div className="logo">
                                    <img src="/assets/img/logo-light.png" alt="Image Not Found" />
                                </div>
                                <p>eBillNext is easy billing software for small shops and businesses. Create bills, manage products, track stock and print invoices quickly.</p>
                                <p>Our simple GST billing and inventory management software saves time and helps you manage your shop every day.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-1"></div>
                    <div className="col-lg-7">
                            <div className="row">
                                     <div className="col-lg-4 col-md-6 mt-50 footer-item pl-50 pl-md-15 pl-xs-15">
                        <div className="f-item link">
                            <h2 className="widget-title">Quick Links</h2>
                            <ul className="useful-link">
                                <li><a href="#Header">Home</a></li>
                                <li><a href="#Feature">Features</a></li>
                                <li><a href="#Pricing">Pricing</a></li>
                                <li><a href="#About">About Us</a></li>
                                <li><a href="#Contact">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mt-50 footer-item pl-50 pl-md-15 pl-xs-15">
                        <div className="f-item link">
                            <h2 className="widget-title">Our Solutions</h2>
                            <ul className="useful-link">
                                <li><a href="#Solution">Quick Billing</a></li>
                                <li><a href="#Solution">Product Billing</a></li>
                                <li><a href="#Solution">Optical Billing</a></li>
                                <li><a href="#Solution">Barcode Management</a></li>
                                <li><a href="#Solution">Stock Management</a></li>
                            </ul>
                        </div>
                    </div>
                     <div className="col-lg-4 col-md-6 footer-item mt-50">
                        <div className="f-item contact">
                            <h2 className="widget-title">Plan</h2>
                            <ul className="useful-link">
                                <li><a href="#Solution">Free Plan </a></li>
                                <li><a href="#Solution">Professional </a></li>
                                <li><a href="#Solution">Industry </a></li>
                                <li><a href="#Solution">Business </a></li>
                                <li><a href="#Solution">Business Plus </a></li>
                            </ul>
                        </div>
                    </div>
                    </div>
                    </div>
                </div>
                <div className="row mt-5">
                    <div className="col-md-5">
                        <ul className="social-style-two">
                            <li>
                                <a href="www.facebook.com" target="_blank"><i className="bi bi-facebook"></i> Facebook</a>
                            </li>
                            <li>
                                <a href="www.instagram.com" target="_blank"><i className="bi bi-instagram"></i> Instagram</a>
                            </li>
                            <li>
                                <a href="www.youtube.com" target="_blank"><i className="bi bi-youtube"></i> Youtube</a>
                            </li>
                        </ul>
                    </div>
                    <div className="col-md-7">
                                    <form className="newsletter-style-two mt-35" action="#">
                                    <input type="email" placeholder="Enter your email" className="form-control light-placeholder" name="email" />
                                    <button type="submit">Subscribe <i className="bi bi-send"></i></button>
                                </form>
                    </div>
                </div>
            </div>
        </div>
  
        
            <div className="container">
                <div className="footer-style-one-bottom">
                <div className="row">
                    <div className="col-lg-6">
                        <p>&copy; Copyright 2027. All Rights Reserved by <a href="#">eBillNext</a></p>
                    </div>
                    <div className="col-lg-6 text-end">
                        <ul className="link-list">
                            <li>
                                <a href="about-us.html">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="about-us.html">Terms & Conditions</a>
                            </li>
                            <li>
                                <a href="contact-us.html">Refund Policy</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        
    </footer>
    
    </>
  );
}
