// filterNode.js — Filters pipeline data based on a condition expression
import { BaseLayout } from './Template/baseLayout';
import { FILTER_CONFIG } from '../utils/nodeConfigs';


export const FilterNode = ({ id, data }) => (
  <BaseLayout id={id} data={data} config={FILTER_CONFIG} />
);
