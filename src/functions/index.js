export const toF = (c) => {
    return (c * 9) / 5 + 32;
};

export const toK = (c) => {
    return c + 273.15;
};

export const formatTemp = (valueC, unit) => {
    if (unit === 'F') {
        return Math.round(toF(valueC));
    }
    if (unit === 'K') {
        return Math.round(toK(valueC));
    }
    return Math.round(valueC);
};
