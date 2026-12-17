import React, { lazy, useState } from 'react'
import allTabs from '../../config/allTabs'
const CommonTabs = lazy(()=>import("../../components/CommonTabs"));
const CommonButton = lazy(()=>import("../../components/CommonButton"));

export default function Products() {
    const [activeTab, setActiveTab] = useState("all");
    const productsTabs =  allTabs.find(item => item.products)?.products;
    return (
        <>
          <div className="d-flex justify-content-between">
          <h6>Products</h6>
            <CommonButton to="/products/add">
              Add Product
            </CommonButton>
          </div>
          <CommonTabs
              tabs={productsTabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          <div className="apple-table-responsive">
          <table className="table apple-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Barcode</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aviator Classic<br/>
                <small>A36542</small></td>
                <td>Sunglasses</td>
                <td>S18765 <span className='btn btn-sm btn-primary btn-barcode'>Print</span></td>
                <td>₹7,490</td>
                <td>12 units</td>
                <td>In stock</td>
                <td>
                  <div className='dropdown apple-more-dropdown'>
                    <button class="btn btn-link  p-0" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                      <i className="bi bi-three-dots"></i>
                    </button>
                    <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                      <li><a class="dropdown-item" href="#">Action</a></li>
                      <li><a class="dropdown-item" href="#">Another action</a></li>
                      <li><a class="dropdown-item" href="#">Something else here</a></li>
                    </ul>
                  </div>
                  </td>
              </tr>
              <tr>
                <td>
                  Air Lite 210<br/>
                <small>A63548</small></td>
                <td>Frames</td>
                <td>F42845 <span className='btn btn-sm btn-primary btn-barcode'>Print</span></td>
                <td>₹2,890</td>
                <td>85 units</td>
                <td>In stock</td>
                <td>
                  <div className='dropdown apple-more-dropdown'>
                    <button class="btn btn-link  p-0" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                      <i className="bi bi-three-dots"></i>
                    </button>
                    <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                      <li><a class="dropdown-item" href="#">Action</a></li>
                      <li><a class="dropdown-item" href="#">Another action</a></li>
                      <li><a class="dropdown-item" href="#">Something else here</a></li>
                    </ul>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  Lens Care Kit<br/>
                  <small>L35698</small>
                </td>
                <td>Accessories</td>
                <td>A92359 <span className='btn btn-sm btn-primary btn-barcode'>Print</span></td>
                <td>₹299</td>
                <td>3 units</td>
                <td>Low stock</td>
                <td>
                  <div className='dropdown apple-more-dropdown'>
                    <button class="btn btn-link  p-0" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                      <i className="bi bi-three-dots"></i>
                    </button>
                    <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                      <li><a class="dropdown-item" href="#">Action</a></li>
                      <li><a class="dropdown-item" href="#">Another action</a></li>
                      <li><a class="dropdown-item" href="#">Something else here</a></li>
                    </ul>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
      </div>
        </>
    )
}
