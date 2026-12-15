import React from 'react'

export default function Settings() {
    return (
        <>
            <h6>Business</h6>
      <div class="apple-table-responsive">
      <table class="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Shop Name</td>
            <td width="75%">
              <input class="form-control" type="text" value="Lens Craft" />
            </td>
          </tr>
          <tr>
            <td>Business Type</td>
            <td>
              <select class="form-select " id="fieldSelect">
                <option selected="">Select</option>
                <option value="3" selected="">Optical Shop</option>
                <option value="1">Other Shop - coming soon</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Owner Name</td>
            <td><input class="form-control" type="text" value="Ram Pradhan" /></td>
          </tr>
          <tr>
            <td>Phone Number</td>
            <td><input class="form-control" type="text" value="3652458942" /></td>
          </tr>
          <tr>
            <td>Email Address</td>
            <td><input class="form-control" type="text" value="vicky@gmail.com" /></td>
          </tr>
          <tr>
            <td>Business Address</td>
            <td><input class="form-control" type="text" value="Angul, Odisha, India" /></td>
          </tr>
          <tr>
            <td>Shop Logo</td>
            <td><input type="file" class="form-control" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04"
                aria-label="Upload" /></td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button class="btn btn-primary">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Tax</h6>
      <div class="apple-table-responsive">
      <table class="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Enable GST</td>
            <td width="75%">
              <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" />
                <label class="form-check-label" for="switchCheckDefault"></label>
              </div>
            </td>
          </tr>

          <tr>
            <td>Default Tax Rate</td>
            <td>
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>0%</option>
                <option value="2">5%</option>
                <option value="3">12%</option>
                <option value="4">18%</option>
                <option value="5">40%</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Tax Calculation</td>
            <td>
              <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1"
                  value="option1" />
                <label class="form-check-label" for="inlineRadio1">Inclusive</label>
              </div>
              <div class="form-check form-check-inline">
                <input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2"
                  value="option2" />
                <label class="form-check-label" for="inlineRadio2">Exclusive</label>
              </div>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button class="btn btn-primary">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Invoice</h6>
      <div class="apple-table-responsive">
      <table class="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Invoice Prefix</td>
            <td width="75%">
              <input type="text" class="form-control" />
            </td>
          </tr>
          <tr>
            <td>Invoice Number Start</td>
            <td>
              <input type="number" class="form-control" />
            </td>
          </tr>
          <tr>
            <td>Invoice Paper Size</td>
            <td>
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>A4</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Invoice Template</td>
            <td>
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>Design 1</option>
                <option value="2" selected>Design 2</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Invoice Footer</td>
            <td>
              <textarea class="form-control"></textarea>
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <button class="btn btn-primary">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

      <h6>Preferences</h6>
      <div class="apple-table-responsive">
      <table class="table apple-table">
        <tbody>
          <tr>
            <td width="25%">Currency</td>
            <td width="75%">
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>INR (₹)</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Date Format</td>
            <td>
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>DD/MM/YYYY</option>
              </select>
            </td>
          </tr>
          <tr>
            <td>Language</td>
            <td>
              <select class="form-select" aria-label="Default select example">
                <option value="1" selected>English</option>
              </select>
            </td>
          </tr>

          <tr>
            <td></td>
            <td>
              <button class="btn btn-primary">Update</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>


        </>
    )
}
