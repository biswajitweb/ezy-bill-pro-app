import React from 'react'

export default function Reports() {
    return (
        <>
             <h6>Sales Report</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Bill Count</th>
            <th>Sales Amount</th>
            <th>Tax</th>
            <th>Net Sales</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10 Dec</td>
            <td>25</td>
            <td>₹35,000</td>
            <td>₹5,339</td>
            <td>₹35,000</td>
          </tr>
          <tr>
            <td>10 Dec</td>
            <td>25</td>
            <td>₹35,000</td>
            <td>₹5,339</td>
            <td>₹35,000</td>
          </tr>
          <tr>
            <td>10 Dec</td>
            <td>25</td>
            <td>₹35,000</td>
            <td>₹5,339</td>
            <td>₹35,000</td>
          </tr>
        </tbody>
      </table>
      </div>

      <h6>Stock Report</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Opening</th>
            <th>Stock In</th>
            <th>Stock Out</th>
            <th>Closing</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frame F-101</td>
            <td>20</td>
            <td>10</td>
            <td>5</td>
            <td>25</td>
          </tr>
          <tr>
            <td>Frame F-101</td>
            <td>20</td>
            <td>10</td>
            <td>5</td>
            <td>25</td>
          </tr>
          <tr>
            <td>Frame F-101</td>
            <td>20</td>
            <td>10</td>
            <td>5</td>
            <td>25</td>
          </tr>
        </tbody>
      </table>
      </div>

      <h6>Outstanding Report</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Total Bill</th>
            <th>Paid</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rahul Das</td>
            <td>₹3,500</td>
            <td>₹2,000</td>
            <td>₹1,500</td>
          </tr>
          <tr>
            <td>Rahul Das</td>
            <td>₹3,500</td>
            <td>₹2,000</td>
            <td>₹1,500</td>
          </tr>
          <tr>
            <td>Rahul Das</td>
            <td>₹3,500</td>
            <td>₹2,000</td>
            <td>₹1,500</td>
          </tr>
        </tbody>
      </table>
      </div>
        </>
    )
}
