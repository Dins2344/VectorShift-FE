// outputNode.js


import { BaseLayout } from "./Template/baseLayout";
import { OUTPUT_NODE } from "../utils/nodeConfigs";



export const OutputNode = ({ id, data }) => {


  return (
    <BaseLayout id={id} data={data} config={OUTPUT_NODE}></BaseLayout>
  
  );
}
