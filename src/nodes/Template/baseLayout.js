
import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { ArrowBigDown } from 'lucide-react';

import { getHandleTopPercent } from '../../utils/common';




export const BaseLayout = ({ id, data, config, children, extraHandles, style, className, }) => {

    const {
        title = 'Node',
        icon = ArrowBigDown,
        inputs = [],
        outputs = [],
        fields = [],
    } = config;
    const Icon = icon
    // Build field state from defaults + incoming data
    const buildInitialState = () => {
        const s = {};
        fields.forEach(({ key, defaultValue }) => {
            s[key] = data?.[key] ?? defaultValue ?? '';
        });
        return s;
    };

    const [fieldValues, setFieldValues] = useState(buildInitialState);

    const handleChange = (key) => (e) => {
        setFieldValues((prev) => ({ ...prev, [key]: e.target.value }));
    };


    return (
        <div
            className={`bg-slate-100 min-w-[200px] bg-surface border border-border-subtle rounded-lg  font-sans relative overflow-visible ${className || ''}`}
        >
            {/* Left (input) handles */}
            {inputs.map((handle, i) => (
                <Handle
                    key={handle.id}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${handle.id}`}
                    style={{
                        top:
                            handle.position !== undefined
                                ? `${handle.position}%`
                                : `${getHandleTopPercent(i, inputs.length)}%`,
                    }}
                    className=" !w-2.5 !h-2.5 !rounded-full !border-2 !border-surface transition-transform duration-150 hover:!scale-[1.4] hover:!shadow-[0_0_0_3px_rgba(99,102,241,0.3)]"
                    title={handle.label}
                />
            ))}

            {/* Right (output) handles */}
            {outputs.map((handle, i) => (
                <Handle
                    key={handle.id}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${handle.id}`}
                    style={{
                        top:
                            handle.position !== undefined
                                ? `${handle.position}%`
                                : `${getHandleTopPercent(i, outputs.length)}%`,
                    }}
                    className="!w-2.5 !h-2.5 !rounded-full !border-2 !border-surface transition-transform duration-150 hover:!scale-[1.4] hover:!shadow-[0_0_0_3px_rgba(99,102,241,0.3)]"
                    title={handle.label}
                />
            ))}

            {/* Extra handles (e.g. dynamic variable handles for TextNode) */}
            {extraHandles}

            {/* Header */}
            <div className="flex items-center gap-[7px] px-3 pt-[9px] pb-2 border-b border-border-subtle bg-white/[0.02] rounded-t-lg">
                <Icon size={25} className="text-gray-700" />
                <span className="text-sm font-semibold text-text-primary tracking-[0.01em] flex-1">{title}</span>
            </div>

            {/* Auto-generated fields */}
            {fields.length > 0 && (
                <div className="px-3 py-2.5 flex flex-col gap-2">
                    {fields.map((field) => (
                        <FieldRenderer
                            key={field.key}
                            field={field}
                            value={fieldValues[field.key]}
                            onChange={handleChange(field.key)}
                        />
                    ))}
                </div>
            )}

            {/* Custom children */}
            {children && <div className="px-3 py-2.5 flex flex-col gap-2">{children}</div>}
        </div>
    );
};





const FieldRenderer = ({ field, value, onChange }) => {
    const { label, type, options, rows = 3, min, max, step } = field;

    const inputBase =
        ' bg-slate-50 w-full bg-elevated border border-border-subtle rounded-sm text-text-primary font-sans text-sm px-2 py-[5px] outline-none transition-colors duration-150 appearance-none ';

    const labelEl = label ? (
        <label className="text-xs font-medium text-text-secondary tracking-[0.04em] uppercase">
            {label}
        </label>
    ) : null;

    let control;

    switch (type) {
        case 'select':
            control = (
                <select
                    className={`${inputBase}  cursor-pointer`}
                    value={value}
                    onChange={onChange}
                >
                    {(options || []).map((opt) => {
                        const val = typeof opt === 'object' ? opt.value : opt;
                        const lbl = typeof opt === 'object' ? opt.label : opt;
                        return (
                            <option key={val} value={val} className="bg-elevated text-text-primary">
                                {lbl}
                            </option>
                        );
                    })}
                </select>
            );
            break;

        case 'textarea':
            control = (
                <textarea
                    className={`${inputBase}  resize-y leading-relaxed min-h-[60px]`}
                    value={value}
                    onChange={onChange}
                    rows={rows}
                />
            );
            break;

        case 'number':
            control = (
                <input
                    className={inputBase}
                    type="number"
                    value={value}
                    onChange={onChange}
                    min={min}
                    max={max}
                    step={step}
                />
            );
            break;

        case 'text':
        default:
            control = (
                <input
                    className={inputBase}
                    type="text"
                    value={value}
                    onChange={onChange}
                />
            );
    }

    return (
        <div className="flex flex-col gap-1 ">
            {labelEl}
            {control}
        </div>
    );
};
