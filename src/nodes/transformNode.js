// transformNode.js — Applies a transformation expression to pipeline data
import { BaseLayout } from './Template/baseLayout';
import { TRANSFORM_CONFIG } from '../utils/nodeConfigs';


export const TransformNode = ({ id, data }) => (
  <BaseLayout id={id} data={data} config={TRANSFORM_CONFIG} />
);
