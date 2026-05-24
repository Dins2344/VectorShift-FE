// submit.js
import { useState } from "react";
import { submitPipeline } from "../api/pipelineApi";
import { useStore } from "../store/store";
import { shallow } from 'zustand/shallow';
import GenericModal from "./modal";

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);



    const [response, setResponse] = useState(null);
    const { nodes, edges } = useStore(selector, shallow);

    const handleSubmit = async () => {

        try {
            setLoading(true)
            setError(null)
            const formData = new URLSearchParams();
            formData.append('nodes', JSON.stringify(nodes));
            formData.append('edges', JSON.stringify(edges));

            const response = await submitPipeline(formData.toString())

            setResponse(response);

            setIsModalOpen(true);
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }

    }

    return (

        <div className="flex flex-col items-center justify-center border-t-2 p-10 gap-3" >
            <button className=" rounded-xl shadow-lg cursor-pointer px-6 py-2 text-gray-700 font-semibold " type="submit" onClick={handleSubmit}>
             {loading ? "Analyzing..." : "Submit"}   
            </button>
            <GenericModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} response={response} tittle={'Pipeline Response'}>
                <div className=" rounded-xl border border-gray-200 bg-gray-50 p-4  text-sm  text-gray-700  whitespace-pre-wrap break-words  ">
                    <p>No of Nodes: {response?.num_nodes}</p>
                    <p>No of Edges: {response?.num_edges}</p>
                    <p>Is GAD: {JSON.stringify(response?.is_dag)}</p>
                </div>
            </GenericModal>

            {error && <p className="text-red-600">Failed. Reason: {error?.message}</p> }

        </div>
    );
}
