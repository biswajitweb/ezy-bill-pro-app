import React from 'react'

export default function ProductBilling() {
    return (
        <>
              <div class="row mb-3">
        <div class="col-md-12">
           <ul class="nav apple-nav">
            <li class="nav-item">
              <a class="nav-link" href="quick-bill.html">Quick Billing</a>
            </li>
            <li class="nav-item">
              <a class="nav-link " href="product-bill.html">Product Billing</a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" href="custom-order.html">Optical Order</a>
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
                <div class="col-md-6">
                  <div class="form-field">
                    <label for="address" class="form-label mb-2">Billing Address</label>
                    <input type="text" class="form-control " id="address" placeholder="" />
                  </div>
                </div>
                 <div class="col-md-3">
                  <div class="form-field">
                    <label for="age" class="form-label mb-2">Age</label>
                    <input type="text" class="form-control " id="age" placeholder="" />
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="form-field">
                    <label for="email" class="form-label mb-2">Expected Delivery Date</label>
                    <input type="text" class="form-control " id="email" placeholder="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card apple-card mb-3">
            <div class="card-header">
              2. Frame
            </div>
            <div class="card-body">

<div class="mb-3">


  <div class="frame-selector mb-4" role="radiogroup" aria-label="Frame type">

    <label class="frame-option">
      <input type="radio" name="frame_type" value="shop_frame" checked />
      <span>Shop Frame</span>
    </label>

    <label class="frame-option">
      <input type="radio" name="frame_type" value="customer_frame" />
      <span>Customer's Own Frame</span>
    </label>

  </div>

  <div class="mb-4">
    <label for="frameSearch" class="form-label fw-semibold">
      Search Frame
    </label>
    <div class="d-flex gap-2">
       <input  type="search"  class="form-control frame-search"  id="frameSearch"  placeholder="Search by product name or ID..." />
       
<button type="button" class="btn btn-light barcode-btn">
  <i class="bi bi-upc-scan"></i>
  <span>Scan barcode</span>
</button>

    </div>
  </div>

  
  <div class="d-flex align-items-center justify-content-between mb-2">
    <label class="form-label fw-semibold mb-0">Added Product</label>
    <span class="text-secondary small">1 item</span>
  </div>

  <div class="apple-table-responsive">
    <table class="table apple-table align-middle">
      <tbody>
        <tr>
          <td>
            <div class="fw-semibold text-dark">Vincent Chase Air</div>
            <small class="text-secondary">VC-1028</small>
          </td>

          <td>
            <span class="badge rounded-pill text-bg-light">
              Normal Frame
            </span>
          </td>

          <td>
            <div class="quantity-control">
              <button type="button" aria-label="Decrease quantity">−</button>
              <span class="fw-semibold">1</span>
              <button type="button" aria-label="Increase quantity">+</button>
            </div>
          </td>

          <td class="fw-semibold text-dark">₹1,600</td>

          <td class="text-end">
            <button type="button" class="remove-product" aria-label="Remove product">
              <i class="bi bi-trash3"></i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

</div>

            </div>
          </div>
          <div class="card apple-card mb-3">
            <div class="card-header">
              3. Prescription
            </div>
            <div class="card-body">

<div class="row g-3">

  <div class="col-lg-6">
    <div class="prescription-card">

      <h6 class="prescription-title">Right Eye (OD)</h6>
      <p class="prescription-subtitle">Prescription details for right eye</p>

      <div class="prescription-grid mb-2">
        <div></div>
        <div class="prescription-label">SPH</div>
        <div class="prescription-label">CYL</div>
        <div class="prescription-label">AXIS</div>
        <div class="prescription-label">VISION</div>
      </div>

      <div class="prescription-grid">
        <div class="prescription-row-label">Distance</div>
        <input class="prescription-input" name="od_distance_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="od_distance_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="od_distance_axis" type="text" placeholder="—" />
        <input class="prescription-input" name="od_distance_vision" type="text" placeholder="—" />
      </div>

      <div class="prescription-line"></div>

      <div class="prescription-grid">
        <div class="prescription-row-label">Reading</div>
        <input class="prescription-input" name="od_reading_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_axis" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_vision" type="text" placeholder="—" />
      </div>
      <div class="prescription-line"></div>

           <div class="prescription-grid">
        <div class="prescription-row-label">Add</div>
        <input class="prescription-input" name="od_reading_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_axis" type="text" placeholder="—" />
        <input class="prescription-input" name="od_reading_vision" type="text" placeholder="—" />
      </div>

    </div>
  </div>

  
  <div class="col-lg-6">
    <div class="prescription-card">

      <h6 class="prescription-title">Left Eye (OS)</h6>
      <p class="prescription-subtitle">Prescription details for left eye</p>

      <div class="prescription-grid mb-2">
        <div></div>
        <div class="prescription-label">SPH</div>
        <div class="prescription-label">CYL</div>
        <div class="prescription-label">AXIS</div>
        <div class="prescription-label">VISION</div>
      </div>

      <div class="prescription-grid">
        <div class="prescription-row-label">Distance</div>
        <input class="prescription-input" name="os_distance_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="os_distance_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="os_distance_axis" type="text" placeholder="—" />
        <input class="prescription-input" name="os_distance_vision" type="text" placeholder="—" />
      </div>

      <div class="prescription-line"></div>

      <div class="prescription-grid">
        <div class="prescription-row-label">Reading</div>
        <input class="prescription-input" name="os_reading_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="os_reading_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="os_reading_axis" type="text" placeholder="—" />
        <input class="prescription-input" name="os_reading_vision" type="text" placeholder="—" />
      </div>
      <div class="prescription-line"></div>

      <div class="prescription-grid">
        <div class="prescription-row-label">Add</div>
        <input class="prescription-input" name="os_reading_sph" type="text" placeholder="—" />
        <input class="prescription-input" name="os_reading_cyl" type="text" placeholder="—" />
        <input class="prescription-input" name="os_reading_axis" type="text" placeholder="—"  />
        <input class="prescription-input" name="os_reading_vision" type="text" placeholder="—" />
      </div>

    </div>
  </div>

</div>


              



            </div>
            <div class="card-footer">
              <div class="row">
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="name" class="form-label mb-2">PD — Pupillary Distance</label>
                    <input type="text" class="form-control " id="name" placeholder="" />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="mobile" class="form-label mb-2">Doctor / Optometrist</label>
                    <input type="text" class="form-control " id="mobile" placeholder="" />
                  </div>
                </div>
                <div class="col-md-12">
                  <div class="form-field">
                    <label for="address" class="form-label mb-2">Notes</label>
                    <input type="text" class="form-control " id="address" placeholder="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card apple-card mb-3">
            <div class="card-header">
              4. Lens Details
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="name" class="form-label mb-2">Lens Type</label>
                    <select class="form-select form-select " id="fieldSelect">
                      <option selected="">Select</option>
                      <option value="1">Single Vision</option>
                      <option value="2">Bifocal</option>
                      <option value="3" selected="">Progressive</option>
                      <option value="3">Office / Computer</option>
                      <option value="3">Reading</option>
                      <option value="3">Plano (Zero Power)</option>
                      <option value="3">Other</option>
                    </select>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-field mb-3">
                    <label for="mobile" class="form-label mb-2">Lens Index</label>
                    <select class="form-select " id="fieldSelect">
                      <option selected="">Select</option>
                      <option value="1">1.50 — Standard</option>
                      <option value="2">1.56 — Thin</option>
                      <option value="3" selected="">1.59 — Polycarbonate</option>
                      <option value="3">1.60 — Thin</option>
                      <option value="3">1.67 — Extra Thin</option>
                      <option value="3">1.74 — Ultra Thin</option>
                      <option value="3">Other</option>
                    </select>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="form-field">
                    <label for="address" class="form-label mb-2">Lens Brand</label>
                    <select class="form-select " id="fieldSelect">
                      <option selected="">Select</option>
                      <option value="1">Essilor</option>
                      <option value="2">ZEISS</option>
                      <option value="3" selected="">HOYA</option>
                      <option value="3">Nikon</option>
                      <option value="3">Seiko</option>
                      <option value="3">Rodenstock</option>
                      <option value="3">Kodak</option>
                      <option value="3">Vision Rx</option>
                      <option value="3">Nova</option>
                      <option value="3">Local / Generic</option>
                      <option value="3">Other</option>
                    </select>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="form-field">
                    <label for="email" class="form-label mb-2">Lens Coating</label>
                    <select class="form-select" id="fieldSelect">
                      <option selected="">Select</option>
                      <option value="1">No Coating</option>
                      <option value="2">Anti-Reflective (AR)</option>
                      <option value="3" selected="">Blue Cut / Blue Filter</option>
                      <option value="3">UV Protection</option>
                      <option value="3">Scratch Resistant</option>
                      <option value="3">Photochromic</option>
                      <option value="3">Polarized</option>
                      <option value="3">Crizal Sapphire HR</option>
                      <option value="3">Crizal Easy Pro</option>
                      <option value="3">Other</option>
                    </select>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-field">
                    <label for="email" class="form-label mb-2">Lens Price</label>
                    <input type="text" class="form-control " id="email" placeholder="" />
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-field">
                    <label for="email" class="form-label mb-2">Notes</label>
                    <input type="text" class="form-control " id="email" placeholder="" />
                  </div>
                </div>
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
                <div class="col-md-6">
                  <label for="discount" class="form-label fw-semibold small me-3"> Discount </label>
                  <div class="input-group">
                    <span class="input-group-text">₹</span>
                    <input type="number" class="form-control" id="discount" value="0" min="0"
                      placeholder="Enter discount" />
                  </div>
                </div>
                <div class="col-md-6">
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
                <div class="col-md-6">
                  <label for="advanceReceived" class="form-label fw-semibold small text-nowrap me-3"> Advance received
                  </label>
                  <div class="input-group">
                    <span class="input-group-text">₹</span>
                    <input type="number" class="form-control" id="advanceReceived" value="1000" min="0"
                      placeholder="Enter advance amount" />
                  </div>
                </div>
                <div class="col-md-6">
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
