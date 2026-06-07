import React from 'react'

const AdminSignUp = () => {
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin SignUp
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Fill in admin details to create admin account
                    </p>
                </div>

                <form method="POST" className="space-y-6">

                    <div>
                        <h2 className="text-xl font-semibold text-gray-700 border-gray-300 mb-4 border-b pb-2">
                            Admin Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Admin Name
                                </label>

                                <input type="text" placeholder="Enter Your Name" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    CNIC Number
                                </label>
                                <input type="text" placeholder="xxxxx-xxxxxxx-x" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Admin Code
                                </label>

                                <input type="text" placeholder="Enter Admin Code" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Admin Email
                                </label>

                                <input type="email" placeholder="admin@email.com" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Password
                                </label>

                                <input type="password" placeholder="Enter Password" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Confirm Password
                                </label>

                                <input type="password" placeholder="Confirm Password" className="w-full p-3 bg-gray-100 rounded-lg outline-none" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="submit"className="bg-black text-white px-6 cursor-pointer py-2 rounded-xl font-semibold">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AdminSignUp