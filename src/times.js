// Accepts a Date, or a 'YYYY-MM-DD' / ISO string, and returns a Date in local time.
// Plain `new Date('2023-04-05')` parses as UTC and can land on the previous day, so
// date-only strings are split manually the way moment used to.
const toLocalDate = (value) => {
    if (value instanceof Date) { return Number.isNaN(value.getTime()) ? null : value }
    if (typeof value !== 'string') { return null }
    const dateOnly = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const date = dateOnly
        ? new Date(+dateOnly[1], +dateOnly[2] - 1, +dateOnly[3])
        : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date
};

const pad = (n) => String(n).padStart(2, '0');

export const convertToReadable = (dateString) => {
    const date = toLocalDate(dateString);
    if (!date) { return null }
    return `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`
}

export const convertYYYMMDDtoDate = (dateString) => {
    if (!!dateString === false) { return null }
    const year = +dateString.substring(0, 4);
    const month = +dateString.substring(5, 7);
    const day = +dateString.substring(8, 10);
    const date = new Date(year, month - 1, day);
    return date
}

export const convertDateToYYMMDD = (dateString) => {
    const date = toLocalDate(dateString);
    if (!date) { return null }
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
