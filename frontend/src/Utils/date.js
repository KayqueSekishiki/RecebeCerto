export function currentDateFormatted(selectDate) {
    let data = parseLocalDate(selectDate),
        dia = data.getDate().toString(),
        diaF = (dia.length === 1) ? '0' + dia : dia,
        mes = (data.getMonth() + 1).toString(),
        mesF = (mes.length === 1) ? '0' + mes : mes,
        anoF = data.getFullYear();
    return diaF + "/" + mesF + "/" + anoF;
}

export function parseLocalDate(value) {
    const datePart = String(value).slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
        const [year, month, day] = datePart.split("-").map(Number);
        return new Date(year, month - 1, day);
    }
    return new Date(value);
}

export function compareDateStatus(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const status = parseLocalDate(date) < today ? "Vencida" : "Pendente";
    return status;
}
