import { X } from "lucide-react";

const GenericModal=({ isOpen, onClose, response,tittle,children})=> {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="relative w-[90%] max-w-md  rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in duration-200 " >
                <button onClick={onClose} className=" absolute right-4 top-4 rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-black transition " >
                    <X size={18} />
                </button>

                <h2 className="  mb-4 text-xl font-semibold text-gray-900 " >
                    {tittle}
                </h2>

                {/* <div className=" rounded-xl border border-gray-200 bg-gray-50 p-4  text-sm  text-gray-700  whitespace-pre-wrap break-words  "  >
                    {JSON.stringify(response, null, 2)}
                </div> */}
                {children}
                <div className="mt-6 flex justify-end">
                    <button onClick={onClose} className="  rounded-xl bg-black  px-4 py-2 text-smfont-medium text-white  hover:opacity-90transition "  >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}


export default GenericModal