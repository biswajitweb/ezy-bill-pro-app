import React, { lazy, useState } from 'react'
import allTabs from '../../config/allTabs'

const CommonTabs = lazy(()=>import("../../components/CommonTabs"));

export default function Orders() {
    const [activeTab, setActiveTab] = useState("all");
    const ordersTabs =  allTabs.find(item => item.orders)?.orders;
    return (
        <>
          <h6>Order</h6>
          <CommonTabs
            tabs={ordersTabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
          
          <div className="apple-table-responsive">
            <table className="table apple-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Order Type</th>
                  <th>Amount</th>
                  <th>Advance</th>
                  <th>Outstanding</th>
                  <th>Delivery</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    #LC-1048<br/>
                    <small>10 Jan 2025</small>
                  </td>
                  <td>Arjun Mehta <br/>
                    <small>6548952413</small>
                  </td>
                  <td>Shop Frame + Lens</td>
                  <td>₹8000</td>
                  <td>₹4000</td>
                  <td>₹4000</td>
                  <td>21 Jan 2027</td>
                  <td>In Progress</td>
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
                    #LC-1028<br/>
                    <small>10 Jan 2025</small>
                  </td>
                  <td>Ram Sharma <br/>
                    <small>2587425985</small>
                  </td>
                  <td>Own Frame + Lens</td>
                  <td>₹6000</td>
                  <td>₹3000</td>
                  <td>₹3000</td>
                  <td>21 Jan 2027</td>
                  <td>Ready</td>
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
                    #LC-1048<br/>
                    <small>10 Jan 2025</small>
                  </td>
                  <td>Arjun Mehta <br/>
                    <small>6548952413</small>
                  </td>
                  <td>Shop Frame + Lens</td>
                  <td>₹5000</td>
                  <td>₹2000</td>
                  <td>₹3000</td>
                  <td>21 Jan 2027</td>
                  <td>Delivered</td>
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
