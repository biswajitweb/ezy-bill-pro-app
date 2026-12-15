import React from 'react'

export default function Billing() {
    return (
        <>
              <div className="row mb-3">
        <div className="col-md-12">
           <ul className="nav apple-nav">
            <li className="nav-item">
              <a className="nav-link active" href="quick-bill.html">Quick Billing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="product-bill.html">Product Billing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="custom-order.html">Optical Order</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="col-md-8">
          <div className="card apple-card mb-3">
            <div className="card-header">
              1. Customer Details
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="form-field mb-3">
                    <label for="name" className="form-label mb-2">Customer Name *</label>
                    <input type="text" className="form-control " id="name" placeholder="" />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-field mb-3">
                    <label for="mobile" className="form-label mb-2">Phone Number *</label>
                    <input type="text" className="form-control " id="mobile" placeholder="" />
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="form-field">
                    <label for="address" className="form-label mb-2">Billing Address</label>
                    <input type="text" className="form-control " id="address" placeholder="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card apple-card">
            <div className="card-header">
              2. Item Details
            </div>
            <div className="card-body">
            
<style>
 
</style>

<div className="item-entry">
  <div className="item-header">
    <div>Item</div>
    <div>Quantity</div>
    <div>Unit</div>
    <div>Price (₹)</div>
    <div></div>
  </div>

  <div className="item-row">

    <div className="item-field">
      <label>Item</label>
      <input type="text" className="form-control" name="item_name[]" value="Item 1" placeholder="Enter item name" />
    </div>

    <div className="item-field">
      <label>Quantity</label>
      <input type="number" className="form-control" name="quantity[]" value="1" min="0" step="any" />
    </div>

    <div className="item-field">
      <label>Unit</label>
      <select className="form-select" name="unit[]">
        <option value="">Select</option>
        <option value="Piece">Piece</option>
        <option value="Kg">Kg</option>
        <option value="Gram" selected>Gram</option>
        <option value="Litre">Litre</option>
        <option value="Meter">Meter</option>
        <option value="Box">Box</option>
        <option value="Pair">Pair</option>
        <option value="Dozen">Dozen</option>
        <option value="Set">Set</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="item-field">
      <label>Price (₹)</label>
      <input type="number" className="form-control" name="price[]" value="1499" min="0" step="0.01" />
    </div>

    <button type="button" className="item-remove" aria-label="Remove item">
      <i className="bi bi-x-lg"></i>
    </button>

  </div>

  <div className="item-row">

    <div className="item-field">
      <label>Item</label>
      <input type="text" className="form-control" name="item_name[]" value="Item 2" placeholder="Enter item name" />
    </div>

    <div className="item-field">
      <label>Quantity</label>
      <input type="number" className="form-control" name="quantity[]" value="1" min="0" step="any" />
    </div>

    <div className="item-field">
      <label>Unit</label>
      <select className="form-select" name="unit[]">
        <option value="">Select</option>
        <option value="Piece">Piece</option>
        <option value="Kg" selected>Kg</option>
        <option value="Gram">Gram</option>
        <option value="Litre">Litre</option>
        <option value="Meter">Meter</option>
        <option value="Box">Box</option>
        <option value="Pair">Pair</option>
        <option value="Dozen">Dozen</option>
        <option value="Set">Set</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="item-field">
      <label>Price (₹)</label>
      <input type="number" className="form-control" name="price[]" value="2499" min="0" step="0.01" />
    </div>

    <button type="button" className="item-remove" aria-label="Remove item">
      <i className="bi bi-x-lg"></i>
    </button>

  </div>

  <div className="item-row">

    <div className="item-field">
      <label>Item</label>
      <input type="text" className="form-control" name="item_name[]" placeholder="Enter item name" />
    </div>

    <div className="item-field">
      <label>Quantity</label>
      <input type="number" className="form-control" name="quantity[]" min="0" step="any" placeholder="0" />
    </div>

    <div className="item-field">
      <label>Unit</label>
      <select className="form-select" name="unit[]">
        <option value="" selected>Select</option>
        <option value="Piece">Piece</option>
        <option value="Kg">Kg</option>
        <option value="Gram">Gram</option>
        <option value="Litre">Litre</option>
        <option value="Meter">Meter</option>
        <option value="Box">Box</option>
        <option value="Pair">Pair</option>
        <option value="Dozen">Dozen</option>
        <option value="Set">Set</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="item-field">
      <label>Price (₹)</label>
      <input type="number" className="form-control" name="price[]" min="0" step="0.01" placeholder="0.00" />
    </div>

    <button type="button" className="item-remove" aria-label="Remove item">
      <i className="bi bi-x-lg"></i>
    </button>

  </div>
  <button type="button" className="add-item-btn">
    <i className="bi bi-plus-circle"></i>
    Add another item
  </button>

</div>

            </div>
          </div>
        </div>
        <div className="col-md-4">
          <aside className="order-summary sticky-top">
            <div className="card apple-card">
            <div className="card-header">
              Order summary
            </div>
            <div className="card-body">              
              <div className="d-flex justify-content-between mb-3">
                <span className="text-secondary">Item 1</span>
                <span className="fw-semibold">₹1,499</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-secondary">Item 2</span>
                <span className="fw-semibold">₹2,499</span>
              </div>

              <hr className="my-3" />

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="fw-semibold">Subtotal</span>
                <span className="fw-bold fs-5">₹4,200</span>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label for="discount" className="form-label fw-semibold small me-3"> Discount </label>
                  <div className="input-group">
                    <span className="input-group-text">₹</span>
                    <input type="number" className="form-control" id="discount" value="0" min="0"
                      placeholder="Enter discount" />
                  </div>
                </div>
                <div className="col-6">
                  <label for="gstTax" className="form-label fw-semibold small"> GST / Tax </label>
                  <select className="form-select" id="gstTax">
                    <option value="0" selected>0%</option>
                    <option value="5">5%</option>
                    <option value="18">18%</option>
                    <option value="40">40%</option>
                  </select>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold fs-5">Total Amount</span>
                <span className="fw-bold fs-3 text-primary">₹4,200</span>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label for="advanceReceived" className="form-label fw-semibold small text-nowrap me-3"> Advance received
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">₹</span>
                    <input type="number" className="form-control" id="advanceReceived" value="1000" min="0"
                      placeholder="Enter advance amount" />
                  </div>
                </div>
                <div className="col-6">
                  <label for="" className="form-label fw-semibold small text-nowrap me-3"> Balance Due</label>
                  <div className="fw-bold fs-5 text-danger w-100 advance-balance-wrap">₹3,200</div>
                </div>
              </div>

              <label className="form-label fw-semibold small">
                Payment method
              </label>

              <div className="d-flex gap-2 mb-4">
                <button type="button" className="btn btn-outline-secondary flex-fill">
                  Cash
                </button>

                <button type="button" className="btn btn-primary flex-fill">
                  UPI
                </button>

                <button type="button" className="btn btn-outline-secondary flex-fill">
                  Card
                </button>

                <button type="button" className="btn btn-outline-secondary flex-fill">
                  Other
                </button>
              </div>

              <div className="d-grid gap-2">
                <button type="button" className="btn btn-primary btn-lg">
                  Create Bill
                </button>

                <button type="button" className="btn btn-light btn-lg">
                  Cancel
                </button>
              </div>

            </div>
          </div>
          </aside>
        
        </div>
      </div>
        </>
    )
}
