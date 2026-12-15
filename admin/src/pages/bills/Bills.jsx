import React from 'react'

export default function Bills() {
    return (
        <>
            <h6>Bills</h6>
      <ul className="nav apple-nav mb-3">
            <li className="nav-item">
              <a className="nav-link active" href="">All Bills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="">Paid</a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">Unpaid</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="">Partial</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="">Receipts</a>
            </li>
          </ul>
      <div className="apple-table-responsive">
        <table className="table apple-table">
          <thead>
            <tr>
              <th>Bill No.</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Due</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>INV-1001</td>
              <td>Rahul Das</td>
              <td>10 Dec</td>
              <td>₹3,500</td>
              <td>₹2,000</td>
              <td>₹1,500</td>
              <td>Partial</td>
            </tr>
            <tr>
              <td>INV-1001</td>
              <td>Rahul Das</td>
              <td>9 Dec</td>
              <td>₹3,500</td>
              <td>₹2,000</td>
              <td>₹1,500</td>
              <td>Paid</td>
            </tr>
            <tr>
              <td>INV-1001</td>
              <td>Rahul Das</td>
              <td>8 Dec</td>
              <td>₹3,500</td>
              <td>₹2,000</td>
              <td>₹0</td>
              <td>Unpaid</td>
            </tr>
          </tbody>
        </table>
      </div>


      <h6>Receipts</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <thead>
          <tr>
            <th>Receipt No.</th>
            <th>Customer</th>
            <th>Bill No.</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Payment Mode</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>REC-001</td>
            <td>Rahul Das</td>
            <td>INV-1001</td>
            <td>10 Dec</td>
            <td>₹2,000</td>
            <td>UPI</td>
          </tr>
          <tr>
            <td>REC-001</td>
            <td>Rahul Das</td>
            <td>INV-1001</td>
            <td>10 Dec</td>
            <td>₹520</td>
            <td>Cash</td>
          </tr>
          <tr>
            <td>REC-001</td>
            <td>Rahul Das</td>
            <td>INV-1001</td>
            <td>10 Dec</td>
            <td>₹2,000</td>
            <td>UPI</td>
          </tr>
        </tbody>
      </table>
      </div>
        </>
    )
}
