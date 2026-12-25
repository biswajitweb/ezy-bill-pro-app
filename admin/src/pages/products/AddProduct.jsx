import React, { lazy } from 'react'

const CommonButton = lazy(() => import("../../components/CommonButton"));

export default function AddProduct() {
    return (
        <>
            <header>
                <div className="d-flex justify-content-between">
                    <CommonButton to="/products" className="btn btn-link">
                        <h6> <i class="bi bi-arrow-left"></i>Add Product</h6></CommonButton>
                </div>
            </header>
            <div className='row'>
                <section className='col-md-8'>
                        <div className="card apple-card mb-4">
                            <div className='card-header'>
                                Basic Information
                            </div>
                            <div className="card-body">
                                <div className='row'>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" className="form-label ">Product Name *</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="mobile" className="form-label ">Product Category *</label>
                                            <select className="form-select " id="fieldSelect">
                                                <option>Select</option>
                                                <option value="1">Sunglass</option>
                                                <option value="2" selected="">Frame</option>
                                                <option value="3" >Accessories</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="mobile" className="form-label ">SKU / Product Code *</label>
                                            <input type="text" className="form-control " id="mobile" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="address" className="form-label ">Brand</label>
                                            <select className="form-select " id="fieldSelect">
                                                <option>Select</option>
                                                <option value="1">Nova</option>
                                                <option value="2" selected="">Ray-Ban</option>
                                                <option value="3" >Fastrack</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="card apple-card mb-4">
                            <div className='card-header'>
                                Pricing & Inventory
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" className="form-label ">Selling Price *</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" className="form-label ">Purchase Price</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" className="form-label ">MRP</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="mobile" className="form-label ">Stock Quantity *</label>
                                            <input type="text" className="form-control " id="mobile" placeholder="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card apple-card">
                            <div className='card-header'>
                                Additional Details
                            </div>
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" class="form-label ">Color</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" class="form-label ">Size</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                     <div className="col-md-6">
                                        <div className="form-field mb-4">
                                            <label for="name" class="form-label ">Model</label>
                                            <input type="text" className="form-control " id="name" placeholder="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex  gap-2 mt-3">
                            <button className="btn apple-btn">Save Product</button>
                            <button className="btn btn-outline-primary">Cancel</button>
                        </div>
                    
                </section>
                <aside className='col-md-4'>
                    <article className='mb-4'>
                        <div className="card apple-card">
                            <div className="card-header">
                                Add Categories
                            </div>
                            <div className="card-body">
                                <table className='table apple-table'>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <input type="text" className="form-control" placeholder='Enter your category name' />
                                            </td>
                                            <td>
                                                <button className="btn apple-btn"><i class="bi bi-plus"></i> Add</button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Sunglasses</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Frames</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Accessories</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </article>
                    <article className='mb-4'>
                        <div className="card apple-card">
                            <div className="card-header">
                                Add Brand
                            </div>
                            <div className="card-body">
                                <table className='table apple-table'>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <input type="text" className="form-control" placeholder='Enter your brand name' />
                                            </td>
                                            <td>
                                                <button className="btn apple-btn"><i class="bi bi-plus"></i> Add</button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Nova</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Ray-Ban</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Fastrack</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </article>
                    <article>
                        <div className="card apple-card">
                            <div className="card-header">
                                Add Additional Details
                            </div>
                            <div className="card-body">
                                <table className='table apple-table'>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <input type="text" className="form-control" placeholder='Attribute Name' />
                                            </td>
                                            <td>
                                                <button className="btn apple-btn"><i class="bi bi-plus"></i> Add</button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Color</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Size</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <span>Model</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-light"><i class="bi bi-pencil"></i></button>
                                                <button className="btn btn-light"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </article>
                </aside>
            </div>




        </>
    )
}
