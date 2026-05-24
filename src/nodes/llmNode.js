// llmNode.js
import { BaseLayout } from './Template/baseLayout';
import { LLMNODE_CONFIG } from '../utils/nodeConfigs';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseLayout id={id} data={data} config={LLMNODE_CONFIG}></BaseLayout>
  
  );
}
