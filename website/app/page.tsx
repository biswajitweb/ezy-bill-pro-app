import Image from "next/image";

export default function Home() {
  return (
    <>

   <div className="back-to-top-wrapper">
        <button id="back_to_top" type="button" className="back-to-top-btn">
            <i className="fas fa-arrow-up"></i>
        </button>
    </div>

    {/* <div id="preloader">
        <div className="hexus-loader-inner">
           <div className="hexus-loader">
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
              <span className="hexus-loader-item"></span>
           </div>
        </div>
     </div> */}

    <header id="Header">
        <nav className="navbar mobile-sidenav navbar-box navbar-default validnavs navbar-sticky no-background navbar-fixed">
            <div className="top-search">
                <div className="container-xl">
                    <div className="input-group">
                        <span className="input-group-addon"><i className="fa fa-search"></i></span>
                        <input type="text" className="form-control" placeholder="Search" />
                        <span className="input-group-addon close-search"><i className="fa fa-times"></i></span>
                    </div>
                </div>
            </div>

            <div className="container nav-box d-flex justify-content-between align-items-center">


                <div className="navbar-header">
                    <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                        <i className="fa fa-bars"></i>
                    </button>
                    <a className="navbar-brand" href="index.html">
                        <img src="/assets/img/logo-light.png" className="logo logo-display" alt="Logo" />
                        <img src="/assets/img/logo.png" className="logo logo-scrolled" alt="Logo" />
                    </a>
                </div>

                <div className="collapse navbar-collapse" id="navbar-menu">

                    <img src="/assets/img/logo.png" alt="Logo" />
                    <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
                        <i className="fa fa-times"></i>
                    </button>

                    <ul className="nav navbar-nav navbar-center" data-in="fadeInDown" data-out="fadeOutUp">
                        <li><a href="#Feature">Features</a></li>
                        <li><a href="#Solution">Solutions</a></li>
                        <li><a href="#About">How It Works</a></li>
                        <li><a href="#Pricing">Pricing</a></li>
                        <li><a href="#About">About</a></li>
                        <li><a href="#Contact">Contact</a></li>
                    </ul>
                </div>

                <div className="attr-right">

                    <div className="attr-nav attr-box">
                        <ul>
                            <li className="side-menu">
                                <a href="#">
                                    <span className="bar-1"></span>
                                    <span className="bar-2"></span>
                                    <span className="bar-3"></span>
                                </a>
                            </li>
                            <li className="button d-flex gap-2">
                                <a className="btn btn-style-one light" href="contact-us.html">Login</a>
                                <a className="btn btn-style-one" href="contact-us.html">Start Free</a>
                            </li>
                        </ul>
                    </div>

                </div>


                <div className="side">
                    <a href="#" className="close-side"><i className="fas fa-times"></i></a>
                    <div className="widget">
                        <div className="logo">
                            <img src="/assets/img/logo-light.png" alt="Logo" />
                        </div>
                        <p>
                            Arrived compass prepare an on as. Reasonable particular on my it in sympathize. Size now easy eat hand how. Unwilling he departure elsewhere dejection at. Heart large seems may purse means.
                        </p>
                    </div>
                    <div className="widget address">
                        <div>
                            <ul>
                                <li>
                                    <div className="content">
                                        <p>Address</p>
                                        <strong>California, TX 70240</strong>
                                    </div>
                                </li>
                                <li>
                                    <div className="content">
                                        <p>Email</p>
                                        <strong>support@validtheme.com</strong>
                                    </div>
                                </li>
                                <li>
                                    <div className="content">
                                        <p>Contact</p>
                                        <strong>+44-20-7328-4499</strong>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="widget newsletter">
                        <h1>Get Subscribed!</h1>
                        <form action="#">
                            <div className="input-group stylish-input-group">
                                <input type="email" placeholder="Enter your e-mail" className="form-control" name="email" />
                                <span className="input-group-addon">
                                    <button type="submit">
                                        <i className="fas fa-long-arrow-right"></i>
                                    </button>
                                </span>
                            </div>
                        </form>
                    </div>
                    <div className="widget social">
                        <ul className="link">
                            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                            <li><a href="#"><svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M4.41177 0H0L5.23083 7.06953L0.334618 13H2.59681L6.29998 8.51461L9.58823 12.9588H14L8.6172 5.68381L8.62673 5.69636L13.2614 0.0825854H10.9992L7.55741 4.25145L4.41177 0ZM2.43522 1.2381H3.80866L11.5648 11.7206H10.1913L2.43522 1.2381Z" fill="currentcolor"></path>
                            </svg></a></li>
                            <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
                            <li><a href="#"><i className="fab fa-behance"></i></a></li>
                        </ul>
                    </div>

                </div>


            </div>

            <div className="overlay-screen"></div>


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
                        <h2>Simple Billing Software for Every Small Shop</h2>
                        <p>Create bills, manage products, track inventory and monitor sales with one easy-to-use business management solution.</p>
                        <div className="btn-flex mt-30">
                            <a href="contact-us.html" className="btn btn-style-one light">Explore Features</a>
                            <a href="contact-us.html" className="btn btn-style-one">Start Free - ₹0 Forever <i className="fas fa-arrow-right"></i></a>
                        </div>
                        <ul>
                            <li>- No Credit Card Required</li>
                            <li>- Free Plan Forever</li>
                        </ul>
                    </div>
                </div>
                <div className="col-xl-5 col-lg-6">
                    <div className="banner-one-dashbaord">
                        <img src="/assets/img/dashboard/1.jpg" alt="Image Not Found" />
                        <div className="card-style-one bg-theme text-light">
                            <p>Active Deals</p>
                            <div className="js-counter">$265,800</div>
                            <img src="/assets/img/illustration/2.png" alt="Image Not Found" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <section id="Trusted" className="highlights-section">
        <div className="container">
            <div className="row">
                <div className="col-md-3">
                    <h4>Easy Billing</h4>
                    <p>Generate bills quickly.</p>
                </div>
                <div className="col-md-3">
                    <h4>Stock Management</h4>
                    <p>Manage products and stock.</p>
                </div>
                <div className="col-md-3">
                    <h4>Sales Reports</h4>
                    <p>Understand your business.</p>
                </div>
                <div className="col-md-3">
                    <h4>Mobile Friendly</h4>
                    <p>Use across devices.</p>
                </div>
            </div>
        </div>
    </section>

    <div id="About" className="feature-style-one-area default-padding">
        <div className="container">
            <div className="feature-style-one-items">
                <div className="row">
                    <div className="col-lg-7 mx-auto">
                        <div className="top-info text-center">
                            <div className="title split-text">Simplifying Billing for Every Business</div>
                        </div>
                    </div>
                </div>
                <div className="feature-one-contents">
                    <div className="row">
                        <div className="col-xl-7">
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
                                                <h5>01. Register</h5>
                                                <p>Create your account.</p>
                                            </li>
                                            <li>
                                                <h5>02. Create Bills</h5>
                                                <p>Choose your billing mode.</p>
                                            </li>
                                            <li><h5>03. Grow</h5>
                                                <p>Track your business.</p>
                                            </li>
                                        </ul>
                                        <a href="contact-us.html" className="btn btn-style-one">Start Free <i className="bi bi-arrow-right"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-5 mt-md-30 mt-xs-30">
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

                                    <div className="swiper-slide">
                                        <div className="feature-caruosel-item">
                                            <div className="icon">
                                                <img src="/assets/img/icon/video.png" alt="Image Not Found" />
                                            </div>
                                            <h4>HD Video Calling</h4>
                                            <p>
                                                HD video calling offers clearer, more detailed audio and video, making communication feel more lifelike through high-resolution video.
                                            </p>
                                            <ul className="list-style-one">
                                                <li>Voice/video calls</li>
                                                <li>Presence indicators</li>
                                                <li>Message Scheduling</li>
                                            </ul>
                                            <a href="services-details.html" className="btn-simple mt-25">
                                                Read More
                                                <svg width="23" height="6" viewBox="0 0 23 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 4.65967H20L15.6875 0.659668" stroke="white" strokeWidth="1.8" />
                                                </svg>
                                            </a>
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
                                <h4>Smart Billing</h4>
                                <p>Quick, product and optical billing.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="left" data-delay="0.2">
                            <div className="icon">
                                <h4>Barcode Management</h4>
                                <p>Generate and print product barcodes.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="left" data-delay="0.4">
                            <div className="icon">
                                <h4>Barcode Management</h4>
                                <p>Generate and print product barcodes.</p>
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
                                <a href="#Contact" className="btn btn-style-one mt-25">Start Free <i className="fas fa-arrow-right"></i></a>
                            </div>
                        </div>
                        <img src="/assets/img/shape/direction-right.png" alt="Image Not Found" />
                    </div>
                </div>
                <div className="col-xl-4 col-lg-3 text-end">
                    <ul className="integration-tools-list">
                        <li className="fade-amin-item" data-fade-from="right">
                            <div className="icon">
                                <h4>Product Management</h4>
                                <p>Manage products, prices and categories.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="right" data-delay="0.2">
                            <div className="icon">
                                <h4>Customer Management</h4>
                                <p>Save customer details and sales history.</p>
                            </div>
                        </li>
                        <li className="fade-amin-item" data-fade-from="right" data-delay="0.4">
                            <div className="icon">
                                <h4>Business Reports</h4>
                                <p>View sales and business performance.</p>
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
                            <div className="sub-title fade-amin-item">Start Free</div>
                            <div className="title split-text">Our Billing Solutions</div>
                            <div className="fade-amin-item"><p>Three billing solutions in one platform</p></div>
                        </div>
                    </div>
                    <div className="col-xl-7 offset-xl-1">
                        <div className="process-style-one-items">

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span>01</span>
                                    <div className="info">
                                        <h3>Quick Billing</h3>
                                        <h6>Starter and all paid plans</h6>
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
                                    <img src="/assets/img/illustration/3.jpg" alt="Image Not Found" />
                                </div>
                            </div>

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span>02</span>
                                    <div className="info">
                                        <h3>Product & Inventory Billing</h3>
                                        <h6>Professional and above</h6>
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
                                    <img src="/assets/img/illustration/4.jpg" alt="Image Not Found" />
                                </div>
                            </div>

                            <div className="process-style-one-item">
                                <div className="content">
                                    <span>03</span>
                                    <div className="info">
                                        <h3>Industry Billing</h3>
                                        <h6>Optical plan</h6>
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
                        <div className="title split-text">Choose the Right Software for Your Business</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="row gutter-md">
                <div className="col-lg-6">
                    <div className="card-style-three fade-amin-item">
                        <div className="info">
                            <h6>Subscription</h6>
                            <h4>SaaS Cloud Edition</h4>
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
                            <a className="btn btn-primary">Explore Cloud Plans</a>
                        </div>
                        <div className="thumb">
                            <img src="/assets/img/illustration/1.jpg" alt="Image Not Found" />
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="card-style-three fade-amin-item">
                        <div className="info">
                            <h6>One-Time Payment</h6>
                            <h4>Client-Server Edition</h4>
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
                            <a className="btn btn-primary">Request Custom Quotation</a>
                        </div>
                        <div className="thumb">
                            <img src="/assets/img/illustration/1.jpg" alt="Image Not Found" />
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
                        <h6>Who Can Use eBillNext?</h6>
                        <div className="title split-text">One Billing Solution for Different Businesses</div>
                        <ul className="fun-fact-style-two mt-50">
                            <li>
                                <div className="js-counter">1.1K</div>
                                <h4>Active Clients</h4>
                                <p>We have over 28,000 active clients, <br /> who are our pride.</p>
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
                <div className="col-lg-7 mx-auto">
                    <div className="site-heading text-center">
                        <span className="sub-title fade-amin-item">Start Free. Upgrade When Your Business Grows.</span>
                        <div className="title split-text">Simple Pricing for Every Business</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container-fluid">
            <div className="pricing-style-one-items fade-amin-item" data-delay="0.3">

                <div className="row">
                    <div className="col-lg-12 text-center">

                        <div className="nav nav-tabs pricing-tab-navs" id="nav-tab" role="tablist">
                            <button className="nav-link active" id="nav-id-1" data-bs-toggle="tab" data-bs-target="#tab1" type="button" role="tab" aria-controls="tab1" aria-selected="true">
                                <span>Monthly</span>
                            </button>
                            <button className="nav-link" id="nav-id-2" data-bs-toggle="tab" data-bs-target="#tab2" type="button" role="tab" aria-controls="tab2" aria-selected="false">
                                <span>Yearly</span>
                            </button>
                        </div>

                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="tab-content pricing-tab-content text" id="nav-tabContent">


                            <div className="tab-pane fade show active" id="tab1" role="tabpanel" aria-labelledby="nav-id-1">
                                <div className="row">

                                    <div className="col-xl-3 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Starter</h3>
                                            <div className="pricing">
                                                ₹0 <span>/Free </span>
                                            </div>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="contact-us.html">Get Started Free <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>No subscription fee</li>
                                                <li>Quick billing</li>
                                                <li>Manual item entry </li>
                                                <li>Quantity and discount</li>
                                                <li>Print and download bills</li>
                                                <li>Previous bill history</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-xl-3 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one active" style={{ backgroundImage: "url('/assets/img/shape/7.jpg')" }}>
                                            <h3>Professional</h3>
                                            <div className="pricing">
                                                ₹9 <span>/Month </span>
                                            </div>
                                            <a className="btn btn-style-one mt-30" href="contact-us.html">Buy Professional Plan <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Everything in Starter </li>
                                                <li>Product management</li>
                                                <li>Product ID and categories</li>
                                                <li>Inventory management</li>
                                                <li>Customer records </li>
                                                <li>Sales reports</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-xl-3 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Industry </h3>
                                            <div className="pricing">
                                                ₹99 <span>/ Month </span>
                                            </div>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="contact-us.html">Buy Optical Plan <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Everything in Professional </li>
                                                <li>Frame and sunglasses </li>
                                                <li>Generate and print barcodes </li>
                                                <li>Manage lens orders </li>
                                                <li>Save customer eye power</li>
                                                <li>Advance and pending payments</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-xl-3 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Enterprise </h3>
                                            <div className="pricing">
                                                Custom Price <span>One-time </span>
                                            </div>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="contact-us.html">Request Custom Software <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Custom billing workflows </li>
                                                <li>Multiple shops and branches </li>
                                                <li>Custom products </li>
                                                <li>Business dashboards </li>
                                                <li>Custom installation</li>
                                                <li>Unlimited PDF generation</li>
                                            </ul>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="tab-pane fade" id="tab2" role="tabpanel" aria-labelledby="nav-id-2">
                                <div className="row">

                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Simplified</h3>
                                            <div className="pricing">
                                                $115.00 <span>Per user / Billed Yearly </span>
                                            </div>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="contact-us.html">Get Started <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Fast and Reliable</li>
                                                <li>Discover Data Everywhere </li>
                                                <li>Customer Management</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one active" style={{ backgroundImage: "url('/assets/img/shape/7.jpg')" }}>
                                            <h3>Basic</h3>
                                            <div className="pricing">
                                                $149.99 <span>Per user / Billed Yearly </span>
                                            </div>
                                            <a className="btn btn-style-one mt-30" href="contact-us.html">Get Started <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Fast and Reliable </li>
                                                <li>Discover Data Everywhere</li>
                                                <li>Promotional Tools</li>
                                                <li>Unlimited Bandwidth</li>
                                                <li>Enrich Data with Context </li>
                                                <li>Privacy Compliance</li>
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="col-xl-4 col-lg-6 col-md-6 mb-30">
                                        <div className="pricing-style-one">
                                            <h3>Business </h3>
                                            <div className="pricing">
                                                $199.50 <span>Per user / Billed Yearly </span>
                                            </div>
                                            <a className="btn btn-style-one btn-border btn-dark mt-30" href="contact-us.html">Get Started <i className="fas fa-arrow-right"></i></a>
                                            <ul className="list-style-three">
                                                <li>Fast and Reliable </li>
                                                <li>Discover Data Everywhere</li>
                                                <li>Promotional Tools</li>
                                                <li>Unlimited Bandwidth</li>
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

    <section id="Comparison" className="plan-feature-section">
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h2>Plan Comparison</h2>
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

    <div id="Contact" className="contact-area overflow-hidden default-padding-bottom pt-240 pt-md-110 pt-xs-70" style={{ backgroundImage: "url('/assets/img/shape/9.jpg')" }}>
        <div className="container">
            <div className="contact-form-heading mb-80 mb-md-50 mb-xs-40">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="title split-text">Let's Talk About Your Business</div>
                        <p>Need help choosing a plan or looking for customized billing software? Get in touch with our team. </p>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-lg-5 pr-80 pr-md-15 pr-xs-15">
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
                                    <select className="form-select" aria-label="Default select example">
                                        <option selected>Select a Plan</option>
                                        <option value="1">Starter </option>
                                        <option value="2">Professional </option>
                                        <option value="3">Industry </option>
                                        <option value="4">Enterprise </option>
                                    </select>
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
                                <button className="btn btn-style-one circle" type="submit" name="submit" id="submit">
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

    <div id="Faq" className="faq-style-one-area default-padding-bottom pt-230 pt-md-110 pt-xs-70">
        <div className="container">
            <div className="row">
                <div className="col-xl-4 col-lg-5">
                    <span className="sub-title fade-amin-item">Recent Faq</span>
                    <div className="title-sm split-text"><div className="line"><div>Common</div> <div >answer</div> </div><div className="line" ><div>and</div> <div>question</div></div></div>
                    <div className="mt-30">
                        <div className="funfact-card bg-theme text-light fade-amin-item" data-delay="0.2">
                            <div className="js-counter"><span className="js-counter-num" data-target="12" data-decimals="0" data-index="0">12</span>,<span className="js-counter-num" data-target="600" data-decimals="0" data-index="1">600</span></div>
                            <h2>Problems</h2>
                            <i className="fas fa-long-arrow-right"></i>
                        </div>
                        <div className="funfact-card bg-dark text-light fade-amin-item" data-delay="0.2">
                            <div className="js-counter"><span className="js-counter-num" data-target="8" data-decimals="0" data-index="0">8</span>,<span className="js-counter-num" data-target="324" data-decimals="0" data-index="1">324</span></div>
                            <h2>Solutions</h2>
                            <i className="fas fa-long-arrow-right"></i>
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
                                    <p>On Enterprise plan</p>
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
                                    <p>Yes! Choose Enterprise and share your business requirements. We will provide a custom quotation</p>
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
            <div className="req-demo-wrap text-center text-light bg-theme" style={{ backgroundImage: "url('/assets/img/shape/2.jpg')" }}>
                <div className="row">
                    <div className="col-xl-8 col-lg-10 mx-auto">
                        <p className="opacity-75">START YOUR BUSINESS JOURNEY</p>
                        <div className="title split-text">Ready to Make Billing Easier?</div>
                        <div className="fade-amin-item">
                            <ul className="list-style-four mt-30">
                                <li>Start with our free plan. </li>
                                <li>No credit card.</li>
                                <li>No subscription and no expiry.</li>
                            </ul>
                            <a href="#" className="btn btn-style-one light mt-30">Start Free - ₹0 Forever</a>
                            <p className="mt-4 opacity-50">Upgrade whenever your business grows.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <footer id="Footer" className="footer-style-one bg-dark text-light overflow-hidden">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="footer-top-style-one">
                        <div className="logo">
                            <img src="/assets/img/logo-light.png" alt="Image Not Found" />
                        </div>
                        <ul className="social-style-two">
                            <li>
                                <a href="#"><i class="bi bi-facebook"></i> Facebook</a>
                            </li>
                            <li>
                                <a href="#"><i class="bi bi-instagram"></i> Instagram</a>
                            </li>
                            <li>
                                <a href="#"><i class="bi bi-youtube"></i> Youtube</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
       

        <div className="container">
            <div className="f-items">
                <div className="row">
                   
                    <div className="col-lg-4 col-md-12 footer-item mt-50">
                        <div className="f-item about">
                            <div className="content">
                                <h2 className="widget-title">About Company</h2>
                                <p>Simple Billing & Business Management Software for Every Small Shop. </p>
                                <form className="newsletter-style-two mt-35" action="#">
                                    <input type="email" placeholder="Enter your email" className="form-control light-placeholder" name="email" />
                                    <button type="submit"><i className="bi bi-send"></i></button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                            <div className="row">
                                     <div className="col-lg-4 col-md-6 mt-50 footer-item pl-50 pl-md-15 pl-xs-15">
                        <div className="f-item link">
                            <h2 className="widget-title">Quick Links</h2>
                            <ul className="useful-link">
                                <li>
                                    <a href="about-us.html">Home</a>
                                </li>
                                <li>
                                    <a href="faq.html">About Us</a>
                                </li>
                                <li>
                                    <a href="help.html">Features</a>
                                </li>
                                <li>
                                    <a href="pricing.html">Pricing</a>
                                </li>
                                <li>
                                    <a href="about-us.html">Contact & Support</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mt-50 footer-item pl-50 pl-md-15 pl-xs-15">
                        <div className="f-item link">
                            <h2 className="widget-title">Our Solutions</h2>
                            <ul className="useful-link">
                                <li>
                                    <a href="about-us.html">Quick Billing</a>
                                </li>
                                <li>
                                    <a href="faq.html">Product Billing</a>
                                </li>
                                <li>
                                    <a href="help.html">Optical Billing</a>
                                </li>
                                <li>
                                    <a href="pricing.html">Enterprise Software</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                     <div className="col-lg-4 col-md-6 footer-item mt-50">
                        <div className="f-item contact">
                            <h2 className="widget-title">Contact Info</h2>
                            <p>
                                101, DLF Cyber City, Bhubaneswar
                            </p>
                            <ul className="contact-list">
                                <li>
                                    <h3>Email:</h3>
                                    <a href="#">hello@ebillnext.com</a>
                                </li>
                                <li>
                                    <h3>Phone:</h3>
                                    <a href="#">+(91)-13265-35648</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                            </div>
                    </div>
                
                   

                </div>
            </div>
        </div>
  
        <div className="footer-style-one-bottom">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <p>&copy; Copyright 2026. All Rights Reserved by <a href="#">eBillNext</a></p>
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
