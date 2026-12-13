import React from 'react'

export default function Login() {
    return (
        <>
            <div className="login-area">
                <div className="card apple-card">
                    <div className="card-header">Login</div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-12">
                                <button className="btn btn-primary mb-3">Login with Google</button>
                                <div>OR</div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-field mb-3">
                                    <label for="name" className="form-label mb-2">Email/phone</label>
                                    <input type="text" className="form-control " id="name" placeholder="" />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-field">
                                    <label for="mobile" className="form-label mb-2">Password</label>
                                    <input type="text" className="form-control " id="mobile" placeholder="" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <button className="btn btn-primary">Login</button>
                    </div>
                </div>
            </div>
        </>
    )
}
