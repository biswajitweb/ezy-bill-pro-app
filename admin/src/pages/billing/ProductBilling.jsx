import React from 'react'

export default function ProductBilling() {
    return (
        <>
              <div class="row mb-3">
        <div class="col-md-12">
           <ul class="nav apple-nav">
            <li class="nav-item">
              <a class="nav-link active" href="quick-bill.html">Quick Billing</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="product-bill.html">Product Billing</a>
            </li>
            <li class="nav-item">
              <a class="nav-link " href="custom-order.html">Optical Order</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="row">
        <div class="col-md-8">
          <div class="card apple-card mb-3">
            <div class="card-header">
              1. Customer Details
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="name" class="form-label mb-2">Customer Name *</label>
                    <input type="text" class="form-control " id="name" placeholder="" />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="mobile" class="form-label mb-2">Phone Number *</label>
                    <input type="text" class="form-control " id="mobile" placeholder="" />
                  </div>
                </div>
                <div class="col-md-12">
                  <div class="form-field">
                    <label for="address" class="form-label mb-2">Billing Address</label>
                    <input type="text" class="form-control " id="address" placeholder="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card apple-card">
            <div class="card-header">
              2. Item Details
            </div>
            <div class="card-body">
            
<style>
 
</style>

<div class="item-entry">
  <div class="item-header">
    <div>Item</div>
    <div>Quantity</div>
    <div>Unit</div>
    <div>Price (₹)</div>
    <div></div>
  </div>

  <div class="item-row">

    <div class="item-field">
      <label>Item</label>
      <input type="text" class="form-control" name="item_name[]" value="Item 1" placeholder="Enter item name" />
    </div>

    <div class="item-field">
      <label>Quantity</label>
      <input type="number" class="form-control" name="quantity[]" value="1" min="0" step="any" />
    </div>

    <div class="item-field">
      <label>Unit</label>
      <select class="form-select" name="unit[]">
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

    <div class="item-field">
      <label>Price (₹)</label>
      <input type="number" class="form-control" name="price[]" value="1499" min="0" step="0.01" />
    </div>

    <button type="button" class="item-remove" aria-label="Remove item">
      <i class="bi bi-x-lg"></i>
    </button>

  </div>

  <div class="item-row">

    <div class="item-field">
      <label>Item</label>
      <input type="text" class="form-control" name="item_name[]" value="Item 2" placeholder="Enter item name" />
    </div>

    <div class="item-field">
      <label>Quantity</label>
      <input type="number" class="form-control" name="quantity[]" value="1" min="0" step="any" />
    </div>

    <div class="item-field">
      <label>Unit</label>
      <select class="form-select" name="unit[]">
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

    <div class="item-field">
      <label>Price (₹)</label>
      <input type="number" class="form-control" name="price[]" value="2499" min="0" step="0.01" />
    </div>

    <button type="button" class="item-remove" aria-label="Remove item">
      <i class="bi bi-x-lg"></i>
    </button>

  </div>

  <div class="item-row">

    <div class="item-field">
      <label>Item</label>
      <input type="text" class="form-control" name="item_name[]" placeholder="Enter item name" />
    </div>

    <div class="item-field">
      <label>Quantity</label>
      <input type="number" class="form-control" name="quantity[]" min="0" step="any" placeholder="0" />
    </div>

    <div class="item-field">
      <label>Unit</label>
      <select class="form-select" name="unit[]">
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

    <div class="item-field">
      <label>Price (₹)</label>
      <input type="number" class="form-control" name="price[]" min="0" step="0.01" placeholder="0.00" />
    </div>

    <button type="button" class="item-remove" aria-label="Remove item">
      <i class="bi bi-x-lg"></i>
    </button>

  </div>
  <button type="button" class="add-item-btn">
    <i class="bi bi-plus-circle"></i>
    Add another item
  </button>

</div>

            </div>
          </div>
        </div>
        <div class="col-md-4">
          <aside class="order-summary sticky-top">
            <div class="card apple-card">
            <div class="card-header">
              Order summary
            </div>
            <div class="card-body">              
              <div class="d-flex justify-content-between mb-3">
                <span class="text-secondary">Item 1</span>
                <span class="fw-semibold">₹1,499</span>
              </div>

              <div class="d-flex justify-content-between mb-3">
                <span class="text-secondary">Item 2</span>
                <span class="fw-semibold">₹2,499</span>
              </div>

              <hr class="my-3" />

              <div class="d-flex justify-content-between align-items-center mb-4">
                <span class="fw-semibold">Subtotal</span>
                <span class="fw-bold fs-5">₹4,200</span>
              </div>

              <div class="row mb-3">
                <div class="col-6">
                  <label for="discount" class="form-label fw-semibold small me-3"> Discount </label>
                  <div class="input-group">
                    <span class="input-group-text">₹</span>
                    <input type="number" class="form-control" id="discount" value="0" min="0"
                      placeholder="Enter discount" />
                  </div>
                </div>
                <div class="col-6">
                  <label for="gstTax" class="form-label fw-semibold small"> GST / Tax </label>
                  <select class="form-select" id="gstTax">
                    <option value="0" selected>0%</option>
                    <option value="1">5%</option>
                    <option value="2">12%</option>
                    <option value="3">18%</option>
                    <option value="4">24%</option>
                  </select>
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="fw-bold fs-5">Total Amount</span>
                <span class="fw-bold fs-3 text-primary">₹4,200</span>
              </div>

              <div class="row mb-3">
                <div class="col-6">
                  <label for="advanceReceived" class="form-label fw-semibold small text-nowrap me-3"> Advance received
                  </label>
                  <div class="input-group">
                    <span class="input-group-text">₹</span>
                    <input type="number" class="form-control" id="advanceReceived" value="1000" min="0"
                      placeholder="Enter advance amount" />
                  </div>
                </div>
                <div class="col-6">
                  <label for="" class="form-label fw-semibold small text-nowrap me-3"> Balance Due</label>
                  <div class="fw-bold fs-5 text-danger w-100 advance-balance-wrap">₹3,200</div>
                </div>
              </div>

              <label class="form-label fw-semibold small">
                Payment method
              </label>

              <div class="d-flex gap-2 mb-4">
                <button type="button" class="btn btn-outline-secondary flex-fill">
                  Cash
                </button>

                <button type="button" class="btn apple-btn flex-fill">
                  UPI
                </button>

                <button type="button" class="btn btn-outline-secondary flex-fill">
                  Card
                </button>

                <button type="button" class="btn btn-outline-secondary flex-fill">
                  Other
                </button>
              </div>

              <div class="d-grid gap-2">
                <button type="button" class="btn apple-btn">
                  Create Bill
                </button>

                <button type="button" class="btn btn-light">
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
