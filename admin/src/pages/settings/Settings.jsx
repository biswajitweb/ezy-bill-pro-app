import React from 'react'

export default function Settings() {
    return (
        <>
            <h6>Business</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Shop Name</td>
            <td width="75%">
              <input className="form-control" type="text" value="Lens Craft" />
            </td>
          </tr>
          <tr>
            <td>Business Type</td>
            <td>
              <select className="form-select " id="fieldSelect">
                <option selected="">Select</option>
                <option value="3" selected="">Optical Shop</option>
                <option value="1">Other Shop - coming soon</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Owner Name</td>
            <td><input className="form-control" type="text" value="Ram Pradhan" /></td>
          </tr>
          <tr>
            <td>Phone Number</td>
            <td><input className="form-control" type="text" value="3652458942" /></td>
          </tr>
          <tr>
            <td>Email Address</td>
            <td><input className="form-control" type="text" value="vicky@gmail.com" /></td>
          </tr>
          <tr>
            <td>Business Address</td>
            <td><input className="form-control" type="text" value="Angul, Odisha, India" /></td>
          </tr>
          <tr>
            <td>Shop Logo</td>
            <td><input type="file" className="form-control" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04"
                aria-label="Upload" /></td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button className="btn apple-btn">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Tax</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Enable GST</td>
            <td width="75%">
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" />
                <label className="form-check-label" for="switchCheckDefault"></label>
              </div>
            </td>
          </tr>
          <tr>
            <td width="25%">GST Number</td>
            <td width="75%">
              <input class="form-control" type="text" />
            </td>
          </tr>
          <tr>
            <td>Default Tax Rate</td>
            <td>
              <select className="form-select" aria-label="Default select example">
                <option value="1" selected>0%</option>
                <option value="2">5%</option>
                <option value="3">12%</option>
                <option value="4">18%</option>
                <option value="5">28%</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Tax Calculation</td>
            <td>
              <div className="form-check form-check-inline">
                <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1"
                  value="option1" defaultChecked  />
                <label className="form-check-label" for="inlineRadio1">Inclusive</label>
              </div>
              <div className="form-check form-check-inline">
                <input className="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2"
                  value="option2" />
                <label className="form-check-label" for="inlineRadio2">Exclusive</label>
              </div>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button className="btn apple-btn">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Invoice</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Invoice Prefix</td>
            <td width="75%">
              <input type="text" className="form-control" />
            </td>
          </tr>
          <tr>
            <td>Invoice Number Start</td>
            <td>
              <input type="number" className="form-control" />
            </td>
          </tr>
          <tr>
            <td>Invoice Paper Size</td>
            <td>
              <select className="form-select" aria-label="Default select example">
                <option value="1" selected>A4</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Invoice Template</td>
            <td>
              <select className="form-select" aria-label="Default select example">
                <option value="1" selected>Design 1</option>
                <option value="2" selected>Design 2</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Invoice Footer</td>
            <td>
              <textarea className="form-control"></textarea>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button className="btn apple-btn">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Preferences</h6>
      <div className="apple-table-responsive">
      <table className="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Currency</td>
            <td width="75%">
             <select className="form-select" defaultValue="INR">
              <option value="INR">INR (₹) - Indian Rupee</option>
              <option value="USD">USD ($) - US Dollar</option>
              <option value="GBP">GBP (£) - British Pound</option>
              <option value="EUR">EUR (€) - Euro</option>
              <option value="AED">AED (د.إ) - UAE Dirham</option>
              <option value="SAR">SAR (﷼) - Saudi Riyal</option>
              <option value="JPY">JPY (¥) - Japanese Yen</option>
              <option value="CNY">CNY (¥) - Chinese Yuan</option>
              <option value="CHF">CHF (CHF) - Swiss Franc</option>
              <option value="THB">THB (฿) - Thai Baht</option>
            </select>
            </td>
          </tr>
          <tr>
            <td>Date Format</td>
            <td>
              <select className="form-select" aria-label="Default select example">
                <option value="1" selected>DD/MM/YYYY</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Language</td>
            <td>
              <select className="form-select" aria-label="Default select example">
                <option value="1" selected>English</option>
              </select>
            </td>
          </tr>

          <tr>
            <td></td>
            <td>
              <button className="btn apple-btn">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>


        </>
    )
}
