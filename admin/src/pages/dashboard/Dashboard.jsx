import React from 'react'

export default function Dashboard() {
    return (
        <>
            <article className='mb-3'>
        <h6>Today's Sales Overview</h6>
         <div className="apple-table-responsive">
        <table className="table apple-table">
          <thead>
            <tr>
              <th>Today's Sales</th>
              <th>Total Bills</th>
              <th>Active Orders</th>
              <th>Pending Payments</th>
              <th>Low Stock</th>
              <th>Ready for Delivery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-success">₹24,000</td>
              <td>25</td>
              <td>18</td>
              <td className="text-danger">₹12,500</td>
              <td className="text-danger">8 Items</td>
              <td className="text-primary">5 Orders</td>
            </tr>
          </tbody>
        </table>
      </div>
      </article>

      <article className='mb-3'>
        <h6>Recent Bills</h6>
         <div class="apple-table-responsive">
        <table class="table apple-table">
          <thead>
            <tr>
              <th>Bill No.</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>INV-1001</td>
              <td>Rahul Das</td>
              <td>11 Dec</td>
              <td>₹3,500</td>
              <td>Partial</td>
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
      </article>

        <article className='mb-3'>
        <h6>Recent Optical Orders</h6>
         <div class="apple-table-responsive">
        <table class="table apple-table">
          <thead>
            <tr>
              <th>Order No.</th>
              <th>Customer</th>
              <th>Order Type</th>
              <th>Delivery Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ORD-1001</td>
              <td>Amit Kumar</td>
              <td>Lens</td>
              <td>13 Dec</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
      </article>

       <article className='mb-3'>
        <h6>Low Stock Products</h6>
         <div class="apple-table-responsive">
        <table class="table apple-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Available Stock</th>
              <th>Minimum Stock</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Frame F-101</td>
              <td>Frame</td>
              <td>2</td>
              <td>5</td>
              <td>Low Stock</td>
            </tr>
          </tbody>
        </table>
      </div>
      </article>

       <article className='mb-3'>
        <h6>Recent Payments</h6>
         <div class="apple-table-responsive">
        <table class="table apple-table">
          <thead>
            <tr>
              <th>Receipt No.</th>
              <th>Customer</th>
              <th>Bill No.</th>
              <th>Payment Mode</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>REC-001</td>
              <td>Priya Sahu</td>
              <td>INV-1001</td>
              <td>UPI</td>
              <td>₹2,000</td>
            </tr>
          </tbody>
        </table>
      </div>
      </article>
      
        </>
    )
}
