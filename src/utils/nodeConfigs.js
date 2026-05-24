import {
    FileText,
    Save,
    BrainCircuit,
    SquareArrowRightEnter,
    SquareArrowRightExit,
    Funnel,
    StickyNote,
    Rotate3D,
    Globe,
    Calculator
} from "lucide-react";

export const NODE_DEFS = [
    { type: 'customInput', label: 'Input', icon: SquareArrowRightEnter },
    { type: 'customOutput', label: 'Output', icon: SquareArrowRightExit },
    { type: 'llm', label: 'LLM', icon: BrainCircuit },
    { type: 'text', label: 'Text', icon: FileText },
    // New nodes
    { type: 'filter', label: 'Filter', icon: Funnel, accentColor: '#ef4444' },
    { type: 'transform', label: 'Transform', icon: Rotate3D, accentColor: '#f97316' },
    { type: 'api', label: 'API Call', icon: Globe, accentColor: '#3b82f6' },
    { type: 'note', label: 'Note', icon: StickyNote, accentColor: '#eab308' },
    { type: 'math', label: 'Math', icon: Calculator, accentColor: '#10b981' },
];


export const INPUT_CONFIG = {
    title: 'Input',
    icon: SquareArrowRightEnter,
    accentColor: '#22c55e',
    inputs: [],
    outputs: [{ id: 'value', label: 'Value' }],
    fields: [
        {
            key: 'inputName',
            label: 'Name',
            type: 'text',
            defaultValue: 'input',
        },
        {
            key: 'inputType',
            label: 'Type',
            type: 'select',
            defaultValue: 'Text',
            options: ['Text', 'File'],
        },
    ],
};


export const LLMNODE_CONFIG = {
    title: 'LLM',
    icon: BrainCircuit,
    accentColor: '#8b5cf6',
    inputs: [
        { id: 'system', label: 'System Prompt' },
        { id: 'prompt', label: 'User Prompt' },
    ],
    outputs: [{ id: 'response', label: 'Response' }],
    fields: [
        {
            key: 'model',
            label: 'Model',
            type: 'select',
            defaultValue: 'gpt-4o',
            options: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo', 'claude-3-opus', 'claude-3-sonnet'],
        },
    ],
};


export const OUTPUT_NODE = {
    title: 'Output',
    icon: SquareArrowRightExit,
    accentColor: '#f59e0b',
    inputs: [{ id: 'value', label: 'Value' }],
    outputs: [],
    fields: [
        {
            key: 'outputName',
            label: 'Name',
            type: 'text',
            defaultValue: 'output',
        },
        {
            key: 'outputType',
            label: 'Type',
            type: 'select',
            defaultValue: 'Text',
            options: ['Text', 'Image'],
        },
    ],
};

export const TEXT_INPUT = {
    title: 'Text',
    icon: FileText,
    accentColor: '#06b6d4',
    inputs: [],
    outputs: [{ id: 'output', label: 'Output' }],
    fields: [],
}

export const API_CONFIG = {
    title: 'API Call',
    icon: Globe,
    accentColor: '#3b82f6',
    inputs: [
        { id: 'body', label: 'Request Body' },
        { id: 'headers', label: 'Headers' },
    ],
    outputs: [
        { id: 'response', label: 'Response' },
        { id: 'status', label: 'Status Code' },
    ],
    fields: [
        {
            key: 'url',
            label: 'URL',
            type: 'text',
            defaultValue: 'https://api.example.com/endpoint',
        },
        {
            key: 'method',
            label: 'Method',
            type: 'select',
            defaultValue: 'GET',
            options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        },
        {
            key: 'timeout',
            label: 'Timeout (ms)',
            type: 'number',
            defaultValue: 5000,
            min: 0,
            max: 60000,
            step: 500,
        },
    ],
};

export const FILTER_CONFIG = {
    title: 'Filter',
    icon: Funnel,
    accentColor: '#ef4444',
    inputs: [{ id: 'data', label: 'Data' }],
    outputs: [
        { id: 'pass', label: 'Pass' },
        { id: 'fail', label: 'Fail' },
    ],
    fields: [
        {
            key: 'condition',
            label: 'Condition',
            type: 'text',
            defaultValue: 'value > 0',
        },
        {
            key: 'mode',
            label: 'Mode',
            type: 'select',
            defaultValue: 'include',
            options: [
                { value: 'include', label: 'Include matches' },
                { value: 'exclude', label: 'Exclude matches' },
            ],
        },
    ],
};

export const MATH_CONFIG = {
    title: 'Math',
    icon: Calculator,
    accentColor: '#10b981',
    inputs: [{ id: 'value', label: 'Value' }],
    outputs: [{ id: 'result', label: 'Result' }],
    fields: [
        {
            key: 'operation',
            label: 'Operation',
            type: 'select',
            defaultValue: 'add',
            options: [
                { value: 'add', label: 'Add' },
                { value: 'subtract', label: 'subtract' },
                { value: 'multiply', label: 'Multiply' },
                { value: 'divide', label: 'Divide' }
            ],
        },
        {
            key: 'operand',
            label: 'Operand',
            type: 'number',
            defaultValue: 1,
            step: 0.01,
        },
    ],
};


export const NOTE_CONFIG = {
    title: 'Note',
    icon: StickyNote,
    accentColor: '#eab308',
    inputs: [],
    outputs: [],
    fields: [
        {
            key: 'content',
            label: '',
            type: 'textarea',
            defaultValue: 'Add your note here...',
            rows: 4,
        },
    ],
};

export const TRANSFORM_CONFIG = {
    title: 'Transform',
    icon: Rotate3D,
    accentColor: '#f97316',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [{ id: 'output', label: 'Output' }],
    fields: [
        {
            key: 'expression',
            label: 'Expression',
            type: 'textarea',
            defaultValue: 'input.trim().toUpperCase()',
            rows: 3,
        },
        {
            key: 'language',
            label: 'Language',
            type: 'select',
            defaultValue: 'javascript',
            options: [
                { value: 'javascript', label: 'JavaScript' },
                { value: 'python', label: 'Python' },
                { value: 'java', label: 'java' },
            ],
        },
    ],
};