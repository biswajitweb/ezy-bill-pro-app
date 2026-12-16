import React from 'react'

export default function Customers() {
    return (
        <>
             <h6>Customer</h6>
      <ul className="nav apple-nav mb-3">
            <li className="nav-item">
              <a className="nav-link active" href="">All Customers</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="">Due Payments</a>
            </li>
          </ul>
      <table className="table apple-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Phone</th>
            <th>ID</th>
            <th>Addresss</th>
            <th>Amount</th>
            <th>Outstanding</th>
            <th>Last Purchase</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Arjun Mehta
            </td>
            <td>6589745265</td>
            <td>C001</td>
            <td>Matri Vihar, Bhubanes...</td>
            <td>₹4,450</td>
            <td>₹550</td>
            <td>1 Jan 2027</td>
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
              Meera Joshi
            </td>
            <td>3654201458</td>
            <td>C002</td>
            <td>Chandrasekharpur, Bhu...</td>
            <td>₹2,450</td>
            <td>₹850</td>
            <td>5 Feb 2027</td>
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
            <td>Neha Gupta</td>
            <td>3654102158</td>
            <td>C003</td>
            <td>Nandan Vihar, Bhuban...</td>
            <td>₹2,450</td>
            <td>₹850</td>
            <td>7 Mar 2027</td>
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
        </>
    )
}
