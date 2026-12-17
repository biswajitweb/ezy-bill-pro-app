import React, { lazy } from 'react'

const CommonButton = lazy(()=>import("../../components/CommonButton"));

export default function AddProduct() {
    return (
        <>
            <div className="d-flex justify-content-between">
                <h6>Add Product</h6>
                <CommonButton to="/products" className="btn btn-link">
                    Back to product
                </CommonButton>
            </div>
        </>
    )
}
