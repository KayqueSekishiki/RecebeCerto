export function currentDateFormatted(selectDate) {
    let data = new Date(selectDate),
        dia = data.getDate().toString(),
        diaF = (dia.length == 1) ? '0' + dia : dia,
        mes = (data.getMonth() + 1).toString(),
        mesF = (mes.length == 1) ? '0' + mes : mes,
        anoF = data.getFullYear();
    return diaF + "/" + mesF + "/" + anoF;
}


export function compareDateStatus(date) {
    const status = new Date(date) < new Date() ? "Vencida" : "Pendente";
    return status;
}