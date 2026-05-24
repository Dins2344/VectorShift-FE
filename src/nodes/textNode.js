// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

import { BaseLayout } from "./Template/baseLayout";

import { getHandleTopPercent, extractVariables } from '../utils/common';
import { TEXT_INPUT } from '../utils/nodeConfigs';


export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [width, setWidth] = useState(220);
  const textareaRef = useRef(null);


  const handleTextChange = (value) => {
    setText(value);

    const extracted = extractVariables(value);
    setVariables(extracted);
  };


  const dynamicHandlers = variables.map((variable, index) => (
    <Handle
      key={variable}
      type="target"
      position={Position.Left}
      id={variable}
      style={{
        top: `${getHandleTopPercent(index, variables.length)}%`,
      }}
      className=" !w-2.5 !h-2.5 !rounded-full !border-2 !border-surface transition-transform duration-150 hover:!scale-[1.4] hover:!shadow-[0_0_0_3px_rgba(99,102,241,0.3)]"
      title={variable}
    />
  ))

  useEffect(() => {
    handleTextChange(text)
  }, [])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;

      const longestLine = text
        .split("\n")
        .reduce(
          (max, line) =>
            Math.max(max, line.length),
          0
        );

      const calculatedWidth =
        Math.min(
          Math.max(longestLine * 8, 220),
          600
        );

      setWidth(calculatedWidth);

    }
  }, [text]);


  return (
    <BaseLayout id={id} data={data} config={TEXT_INPUT} extraHandles={dynamicHandlers}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => handleTextChange(e.target.value)}
        style={{ width: `${width}px`, }}
        className=" rounded-md bg-slate-50"
      />
    </BaseLayout>

  );
}
