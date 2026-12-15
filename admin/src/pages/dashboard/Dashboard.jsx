import React from 'react'

export default function Dashboard() {
    return (
        <>
            <article>
        <h6>Today's Sales Overview</h6>
         <div class="apple-table-responsive">
        <table class="table apple-table">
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
              <td class="text-success">₹24,000</td>
              <td>25</td>
              <td>18</td>
              <td class="text-danger">₹12,500</td>
              <td class="text-danger">8 Items</td>
              <td class="text-primary">5 Orders</td>
            </tr>
          </tbody>
        </table>
      </div>
      </article>
        </>
    )
}
