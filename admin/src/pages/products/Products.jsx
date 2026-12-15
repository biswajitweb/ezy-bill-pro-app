import React, { lazy, useState } from 'react'
import allTabs from '../../config/allTabs'
const CommonTabs = lazy(()=>import("../../components/CommonTabs"));

export default function Products() {
    const [activeTab, setActiveTab] = useState("all");
    const productsTabs =  allTabs.find(item => item.products)?.products;
    return (
        <>
          <div className="d-flex justify-content-between">
          <h6>Products</h6>
            <button type="button" className="btn btn-primary" onclick="window.location.href='add-new-product.html'"> Add Product</button>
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
                <th>Sticker</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aviator Classic<br/>
                <small>A36542</small></td>
                <td>Sunglasses</td>
                <td>S18765 </td>
                <td>₹7,490</td>
                <td>12 units</td>
                <td>In stock</td>
                <td><button className="btn btn-sm btn-primary">Print Barcode</button></td>
                <td><i className="bi bi-three-dots"></i></td>
              </tr>
              <tr>
                <td>
                  Air Lite 210<br/>
                <small>A63548</small></td>
                <td>Frames</td>
                <td>F42845 </td>
                <td>₹2,890</td>
                <td>85 units</td>
                <td>In stock</td>
                <td><button className="btn btn-sm btn-primary">Print Barcode</button></td>
                <td><i className="bi bi-three-dots"></i></td>
              </tr>
              <tr>
                <td>
                  Lens Care Kit<br/>
                  <small>L35698</small>
                </td>
                <td>Accessories</td>
                <td>A92359</td>
                <td>₹299</td>
                <td>3 units</td>
                <td>Low stock</td>
                <td><button className="btn btn-sm btn-primary">Print Barcode</button></td>
                <td><i className="bi bi-three-dots"></i></td>
              </tr>
            </tbody>
          </table>
      </div>
        </>
    )
}
