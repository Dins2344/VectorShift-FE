// noteNode.js — Sticky note for annotating the pipeline (no handles)
import { BaseLayout } from './Template/baseLayout';
import { NOTE_CONFIG } from '../utils/nodeConfigs';


export const NoteNode = ({ id, data }) => (
  <BaseLayout id={id} data={data} config={NOTE_CONFIG} />
);
