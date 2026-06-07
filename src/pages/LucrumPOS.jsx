import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LucrumPOS = () => {

    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="space-y-8">
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-5">Operater</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>LucrumPOS</span>
                                <ArrowUpRight size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-5">Branch Manager</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Demand</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Rejection</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Demand History</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Rejection History</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Opening Shift</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Closing Shift</span>
                                <ArrowUpRight size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-5">Administration</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <button onClick={()=>navigate("/employee")} className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Employee Registration</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button onClick={()=>navigate("/branch-signup")} className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Branch SignUp</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button onClick={()=>navigate("/manager-signup")} className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Manager SignUp</span>
                                <ArrowUpRight size={16} />
                            </button>
                            <button onClick={()=>navigate("/admin-signup")} className="flex items-center justify-between px-5 py-3 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-xl hover:bg-teal-500 cursor-pointer hover:text-white hover:shadow-lg transition-all duration-300">
                                <span>Admin SignUp</span>
                                <ArrowUpRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default LucrumPOS;