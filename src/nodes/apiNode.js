// apiNode.js — Makes an HTTP API call with a configurable URL and method
import { BaseLayout } from './Template/baseLayout';
import { API_CONFIG } from '../utils/nodeConfigs';


export const ApiNode = ({ id, data }) => (
  <BaseLayout id={id} data={data} config={API_CONFIG} />
);
