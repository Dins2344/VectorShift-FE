

export const getHandleTopPercent = (index, total) => {
    if (total === 1) return 50;
    const step = 100 / (total + 1);
    return step * (index + 1);
};



export const extractVariables = (text) => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

    const matches = [...text.matchAll(regex)];
    return [...new Set(matches.map(match => match[1]))];
};