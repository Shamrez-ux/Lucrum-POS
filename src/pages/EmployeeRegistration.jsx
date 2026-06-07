import React from "react";

const EmployeeRegistration = () => {

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Employee Registration
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Fill in employee details and upload required documents
                    </p>
                </div>

                <form method="POST" className="space-y-6">

                    <div>
                        <h2 className="text-xl font-semibold border-gray-300 text-gray-700 mb-4 border-b pb-2">
                            Personal Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name
                                </label>
                                <input type="text" placeholder="Enter Full Name"className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Father Name
                                </label>
                                <input type="text" placeholder="Enter Father Name" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    CNIC Number
                                </label>
                                <input type="text" placeholder="xxxxx-xxxxxxx-x" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Contact Number
                                </label>
                                <input type="text" placeholder="03XX-XXXXXXX" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Date of Birth
                                </label>
                                <input type="date" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Date of Joining
                                </label>
                                <input type="date" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address
                                </label>
                                <input type="email" placeholder="employee@email.com" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Gender
                                </label>
                                <select className="w-full p-3 bg-gray-100 rounded-lg outline-none">
                                    <option>Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold border-gray-300 text-gray-700 mb-4 border-b pb-2">
                            Address Details
                        </h2>

                        <textarea rows="4" placeholder="Enter House Address" className="w-[60%] p-3 bg-gray-100 rounded-lg outline-none"></textarea>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold border-gray-300 text-gray-700 mb-4 border-b pb-2">
                            Job Information
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Branch
                                </label>
                                <input type="text" placeholder="Enter Branch" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Designation
                                </label>
                                <input type="text" placeholder="Enter Designation" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold border-gray-300 text-gray-700 mb-4 border-b pb-2">
                            Required Documents
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    CNIC Front Side
                                </label>
                                <input type="file" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    CNIC Back Side
                                </label>
                                <input type="file" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Last Degree Certificate
                                </label>
                                <input type="file" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Police Character Certificate
                                </label>
                                <input type="file" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Passport Size Picture
                                </label>
                                <input type="file" className="w-full p-3 bg-gray-100 rounded-lg outline-none"/>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="submit" className="bg-black px-4 py-3 text-white rounded-xl font-semibold">
                            Register Employee
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmployeeRegistration;