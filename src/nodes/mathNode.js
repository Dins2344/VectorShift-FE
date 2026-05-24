// mathNode.js — Applies a math operation between an input and a constant value
import { BaseLayout } from './Template/baseLayout';
import { MATH_CONFIG } from '../utils/nodeConfigs';

export const MathNode = ({ id, data }) => (
  <BaseLayout id={id} data={data} config={MATH_CONFIG} />
);
