function getMonthName(month){
    
    const month = ["january", "feburary", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december",]
    if (typeof month === "number" && Number.isInteger(month) && month >=1 && month <=12){
        return month [month - 1];

    } else {
        return "invaild input";
    }
}
module.exports = getMonthName;
