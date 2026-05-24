// toolbar.js

import { DraggableNode } from './draggableNode';
import { NODE_DEFS } from "../utils/nodeConfigs";

export const PipelineToolbar = () => {

    return (
        <div className='p-5 border-b-2'  >
            <div className='flex flex-row items-center  gap-3' >
                {NODE_DEFS.map((node) => {
                    return <DraggableNode type={node.type} label={node.label} icon={node.icon}></DraggableNode>
                })}
            </div>
        </div>
    );
};
