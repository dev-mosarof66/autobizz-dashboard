export const getMonth = (date: string) => {
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const monthIndex = new Date(date).getMonth();
    const year = new Date(date).getFullYear();

    return monthNames[monthIndex] + " " + year;
};


