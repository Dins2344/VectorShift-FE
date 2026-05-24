// inputNode.js

import { BaseLayout } from './Template/baseLayout';
import { INPUT_CONFIG } from '../utils/nodeConfigs';


export const InputNode = ({id,data}) => {
  return (
    <BaseLayout id={id} config={INPUT_CONFIG} data={data} ></BaseLayout>
  );
}