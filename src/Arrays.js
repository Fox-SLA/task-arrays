export function arraySorting(data) {
    if (data.trim() === '') {
        return '';
    }

    return data
        .split(',')
        .map(Number)
        .sort((a, b) => a - b)
        .join(',');
}

export function arrayFiltering(data) {
    return data.filter((value) => value <= 100);
}

export function arrayPushing(array1, array2) {
    const result = [];

    for (let i = 0; i < array1.length; i++) {
        result.push(array1[i], array2[i]);
    }

    return result;
}
