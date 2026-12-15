import React from 'react'

export default function Orders() {
    return (
        <>
            <h6>Order</h6>
       <ul className="nav apple-nav mb-3">
            <li className="nav-item">
              <a className="nav-link active" href="">All Orders</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="">Pending</a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">In Progress</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="">Ready</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="">Delivered</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="">Cancelled</a>
            </li>
          </ul>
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
            <td><i className="bi bi-three-dots"></i></td>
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
            <td><i className="bi bi-three-dots"></i></td>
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
            <td><i className="bi bi-three-dots"></i></td>
          </tr>
        </tbody>
      </table>
      </div>
        </>
    )
}
